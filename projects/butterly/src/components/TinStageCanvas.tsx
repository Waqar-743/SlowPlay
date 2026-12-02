'use client';

import { useEffect, useImperativeHandle, useRef, forwardRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  computeScrollPose,
  dampValue,
  easeOutCubic,
  LidMode,
  ScrollPose,
  TIN_SIZES,
  TinSizeId,
  TinTheme,
  ViewMode,
} from '@/lib/showcase';
import { buildProceduralTinRig, ProceduralTinRig } from '@/lib/tin-geometry';

export interface TinStageHandle {
  nudgeRotation: (radians: number) => void;
  applyDragDelta: (dx: number) => void;
  endDrag: () => void;
  captureThumbnail: () => string | null;
}

interface TinStageCanvasProps {
  brandName: string;
  subtitle: string;
  size: TinSizeId;
  theme: TinTheme;
  viewMode: ViewMode;
  lidMode: LidMode;
  autoSpin: boolean;
  sectionIds: readonly string[];
  onSectionChange?: (sectionIndex: number) => void;
  onThumbnailReady?: (dataUrl: string) => void;
  onReady?: () => void;
}

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

const TinStageCanvas = forwardRef<TinStageHandle, TinStageCanvasProps>(
  function TinStageCanvas(
    {
      brandName,
      subtitle,
      size,
      theme,
      viewMode,
      lidMode,
      autoSpin,
      sectionIds,
      onSectionChange,
      onThumbnailReady,
      onReady,
    },
    ref
  ) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [webglUnavailable, setWebglUnavailable] = useState(false);

    // Keep reactive props in refs so WebGLRenderer mounts strictly once
    const propsRef = useRef({
      brandName,
      subtitle,
      size,
      theme,
      viewMode,
      lidMode,
      autoSpin,
      sectionIds,
      onSectionChange,
      onThumbnailReady,
      onReady,
    });

    propsRef.current = {
      brandName,
      subtitle,
      size,
      theme,
      viewMode,
      lidMode,
      autoSpin,
      sectionIds,
      onSectionChange,
      onThumbnailReady,
      onReady,
    };

    const rigRef = useRef<ProceduralTinRig | null>(null);
    const maxAnisoRef = useRef<number>(4);
    const renderThumbRef = useRef<(() => string | null) | null>(null);

    // Turntable kinetic state shared between imperative controls and rAF loop
    const spinStateRef = useRef({
      angle: -Math.PI * 0.5, // faces label cleanly forward on load
      velocity: (Math.PI * 2) / 5.5,
      nudgeRemaining: 0,
      dragging: false,
      lastActiveSection: 0,
    });

    useImperativeHandle(
      ref,
      () => ({
        nudgeRotation(radians: number) {
          spinStateRef.current.nudgeRemaining += radians;
        },
        applyDragDelta(dx: number) {
          spinStateRef.current.dragging = true;
          const deltaAngle = dx * 0.012;
          spinStateRef.current.angle += deltaAngle;
          spinStateRef.current.velocity = deltaAngle * 45;
        },
        endDrag() {
          spinStateRef.current.dragging = false;
        },
        captureThumbnail() {
          return renderThumbRef.current ? renderThumbRef.current() : null;
        },
      }),
      []
    );

    // Live-update procedural label & materials whenever customization changes (no teardown!)
    useEffect(() => {
      const rig = rigRef.current;
      if (!rig) return;
      const update = () => {
        rig.updateAppearance(
          { brandName, subtitle, size, theme, lidMode },
          maxAnisoRef.current
        );
        if (renderThumbRef.current && propsRef.current.onThumbnailReady) {
          const shot = renderThumbRef.current();
          if (shot) propsRef.current.onThumbnailReady(shot);
        }
      };

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(update).catch(update);
      } else {
        update();
      }
    }, [brandName, subtitle, size, theme, lidMode]);

    // Mount WebGLRenderer & Three.js scene strictly once
    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareGl();
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setWebglUnavailable(true);
        propsRef.current.onReady?.();
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.setClearColor(0x000000, 0);

      const canvas = renderer.domElement;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(canvas);

      maxAnisoRef.current = isSoftwareGl
        ? 1
        : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        28,
        Math.max(window.innerWidth, 1) / Math.max(window.innerHeight, 1),
        0.1,
        100
      );
      camera.position.set(0, 0, 10);

      // Studio environment reflections (PMREM + RoomEnvironment)
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;
      pmremGenerator.dispose();

      // Three-point warm/cool studio lighting
      const hemiLight = new THREE.HemisphereLight(0xdce9ff, 0x16388c, 0.7);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff7ea, 1.35);
      keyLight.position.set(2.4, 3.6, 4.4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x9ec0ff, 1.05);
      rimLight.position.set(-3.2, 1.8, -2.4);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xffe9c7, 0.45);
      fillLight.position.set(0, -2.5, 3.2);
      scene.add(fillLight);

      // Build procedural composite 3D tin rig
      const rig = buildProceduralTinRig(
        {
          brandName: propsRef.current.brandName,
          subtitle: propsRef.current.subtitle,
          size: propsRef.current.size,
          theme: propsRef.current.theme,
          lidMode: propsRef.current.lidMode,
        },
        maxAnisoRef.current
      );
      rigRef.current = rig;

      const placeGroup = new THREE.Group();
      const spinGroup = new THREE.Group();
      spinGroup.rotation.y = spinStateRef.current.angle;
      spinGroup.add(rig.root);
      placeGroup.add(spinGroup);
      scene.add(placeGroup);

      // Dedicated floating hero cookies group (tracks viewport center, fades out on scroll)
      const heroCookiesGroup = new THREE.Group();
      for (const fc of rig.floatingCookies) {
        heroCookiesGroup.add(fc.mesh);
      }
      scene.add(heroCookiesGroup);

      // Offscreen 160x160 thumbnail renderer (uses warm cream studio backdrop)
      const captureThumbnail = (): string | null => {
        try {
          const prevClear = new THREE.Color();
          const prevAlpha = renderer.getClearAlpha();
          renderer.getClearColor(prevClear);
          const prevW = window.innerWidth;
          const prevH = window.innerHeight;

          const thumbCam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
          thumbCam.position.set(0, 1.15, 4.6);
          thumbCam.lookAt(0, 0.12, 0);

          const prevPlacePos = placeGroup.position.clone();
          const prevPlaceRot = placeGroup.rotation.clone();
          const prevPlaceScale = placeGroup.scale.clone();
          const prevSpinY = spinGroup.rotation.y;
          const prevFloatVis = heroCookiesGroup.visible;

          placeGroup.position.set(0, 0, 0);
          placeGroup.rotation.set(0.14, 0, 0.05);
          placeGroup.scale.setScalar(1.0);
          spinGroup.rotation.y = -Math.PI * 0.5;
          heroCookiesGroup.visible = false;

          renderer.setSize(160, 160, false);
          renderer.setClearColor(0xede6d6, 1);
          renderer.render(scene, thumbCam);
          const dataUrl = renderer.domElement.toDataURL('image/png');

          // Restore viewport state cleanly
          placeGroup.position.copy(prevPlacePos);
          placeGroup.rotation.copy(prevPlaceRot);
          placeGroup.scale.copy(prevPlaceScale);
          spinGroup.rotation.y = prevSpinY;
          heroCookiesGroup.visible = prevFloatVis;
          renderer.setClearColor(prevClear, prevAlpha);
          renderer.setSize(prevW, prevH, false);
          camera.aspect = Math.max(prevW, 1) / Math.max(prevH, 1);
          camera.updateProjectionMatrix();
          return dataUrl;
        } catch {
          return null;
        }
      };

      renderThumbRef.current = captureThumbnail;

      // Re-draw canvas textures once Google Fonts finish loading so Kaushan Script renders crisp
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready
          .then(() => {
            rig.updateAppearance(
              {
                brandName: propsRef.current.brandName,
                subtitle: propsRef.current.subtitle,
                size: propsRef.current.size,
                theme: propsRef.current.theme,
                lidMode: propsRef.current.lidMode,
              },
              maxAnisoRef.current
            );
            const shot = captureThumbnail();
            if (shot) propsRef.current.onThumbnailReady?.(shot);
          })
          .catch(() => {});
      }

      const handleResize = () => {
        const w = Math.max(window.innerWidth, 1);
        const h = Math.max(window.innerHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      handleResize();
      window.addEventListener('resize', handleResize);

      const onContextLost = (event: Event) => {
        event.preventDefault();
      };
      canvas.addEventListener('webglcontextlost', onContextLost);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Compute initial pose immediately so first paint is framed
      const getSectionTops = (): number[] => {
        const ids = propsRef.current.sectionIds;
        const vh = Math.max(window.innerHeight, 1);
        return ids.map((id, idx) => {
          const el = document.getElementById(id);
          return el ? el.offsetTop : idx * vh;
        });
      };

      const isCompactViewport = () =>
        window.innerWidth < 820 || window.innerWidth / Math.max(window.innerHeight, 1) < 0.8;

      const initialEval = computeScrollPose(
        window.scrollY || 0,
        getSectionTops(),
        window.innerHeight,
        isCompactViewport(),
        propsRef.current.viewMode
      );

      const displayedPose: ScrollPose = { ...initialEval.pose };
      let displayedSizeScale = TIN_SIZES[propsRef.current.size].scaleFactor;
      let displayedLidOpen = propsRef.current.lidMode === 'open' ? 1 : 0;
      let displayedHeroVis = initialEval.heroVisibility;

      const startTime = performance.now();
      let lastTime = startTime;
      let frameId = 0;
      let disposed = false;

      // Capture first thumbnail and notify parent ready
      const firstThumb = captureThumbnail();
      if (firstThumb) propsRef.current.onThumbnailReady?.(firstThumb);
      propsRef.current.onReady?.();

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext | null;
        if (gl && typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 6);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 6);
        } else {
          frameId = window.setTimeout(cb, 90);
        }
      };

      const tick = () => {
        if (disposed) return;
        const now = performance.now();
        const maxDt = isSoftwareGl ? 0.25 : 0.05;
        const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), maxDt);
        lastTime = now;
        const elapsed = (now - startTime) / 1000;

        const w = Math.max(window.innerWidth, 1);
        const h = Math.max(window.innerHeight, 1);
        const compact = isCompactViewport();
        const tops = getSectionTops();
        const evalPose = computeScrollPose(
          window.scrollY || 0,
          tops,
          h,
          compact,
          propsRef.current.viewMode
        );

        // Notify React only when active section index actually changes
        if (evalPose.activeSection !== spinStateRef.current.lastActiveSection) {
          spinStateRef.current.lastActiveSection = evalPose.activeSection;
          propsRef.current.onSectionChange?.(evalPose.activeSection);
          container.dataset.section = String(evalPose.activeSection);
        }

        // Exponential pose damping (snappier on software GL / reduced motion so poses settle promptly)
        const dampLambda = prefersReducedMotion ? 45 : isSoftwareGl ? 18 : 8.5;
        displayedPose.x = dampValue(displayedPose.x, evalPose.pose.x, dampLambda, dt);
        displayedPose.y = dampValue(displayedPose.y, evalPose.pose.y, dampLambda, dt);
        displayedPose.h = dampValue(displayedPose.h, evalPose.pose.h, dampLambda, dt);
        displayedPose.roll = dampValue(displayedPose.roll, evalPose.pose.roll, dampLambda, dt);
        displayedPose.pitch = dampValue(displayedPose.pitch, evalPose.pose.pitch, dampLambda, dt);

        const targetSizeScale = TIN_SIZES[propsRef.current.size].scaleFactor;
        displayedSizeScale = dampValue(displayedSizeScale, targetSizeScale, 9.0, dt);

        const targetLidOpen = propsRef.current.lidMode === 'open' ? 1 : 0;
        displayedLidOpen = dampValue(displayedLidOpen, targetLidOpen, 8.5, dt);

        displayedHeroVis = dampValue(
          displayedHeroVis,
          evalPose.heroVisibility,
          isSoftwareGl ? 28 : 14,
          dt
        );

        // Subtle opening rise in the first 0.9s (skipped under reduced motion or software GL first paint)
        const introProgress =
          prefersReducedMotion || isSoftwareGl
            ? 1
            : easeOutCubic(Math.min(Math.max((elapsed - 0.08) / 0.85, 0), 1));
        const introOffsetY = (1 - introProgress) * 0.42;

        // Convert screen-space pose to Three.js world space
        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const visibleHeight = 2 * Math.tan(fovRad / 2) * camera.position.z;
        const visibleWidth = visibleHeight * (w / h);

        const worldX = (displayedPose.x - 0.5) * visibleWidth;
        const worldY = -(displayedPose.y + introOffsetY - 0.5) * visibleHeight;
        const worldScale = ((displayedPose.h * visibleHeight) / rig.modelHeight) * displayedSizeScale;

        placeGroup.position.set(worldX, worldY, 0);
        placeGroup.scale.setScalar(worldScale);
        placeGroup.rotation.set(
          THREE.MathUtils.degToRad(displayedPose.pitch),
          0,
          THREE.MathUtils.degToRad(displayedPose.roll)
        );

        // Turntable spin + arrow nudges + drag coasting
        const spin = spinStateRef.current;
        if (!spin.dragging) {
          const targetSpeed =
            prefersReducedMotion || !propsRef.current.autoSpin
              ? 0
              : (Math.PI * 2) / 5.5;
          spin.velocity = dampValue(spin.velocity, targetSpeed, 2.2, dt);
          spin.angle += spin.velocity * dt;
        }

        if (Math.abs(spin.nudgeRemaining) > 0.0005) {
          const step = spin.nudgeRemaining * (1 - Math.exp(-6.5 * dt));
          spin.angle += step;
          spin.nudgeRemaining -= step;
        }

        spinGroup.rotation.y = spin.angle;

        // Lid breathing & open/sealed interpolation
        const lidBreath =
          prefersReducedMotion ? 0 : Math.sin(elapsed * 1.9) * 0.032 * displayedLidOpen;
        rig.lidGroup.position.set(
          0.18 * displayedLidOpen,
          0.35 + 0.51 * displayedLidOpen + lidBreath,
          -0.34 * displayedLidOpen
        );
        rig.lidGroup.rotation.set(
          -0.36 * displayedLidOpen,
          0.12 * displayedLidOpen,
          -0.18 * displayedLidOpen
        );

        // Floating hero cookies positioning & scroll fade-out
        heroCookiesGroup.visible = displayedHeroVis > 0.03;
        if (heroCookiesGroup.visible) {
          const spreadX = compact ? 0.52 : 1.0;
          const spreadY = compact ? 0.52 : 1.0;
          const heroScaleBase = (visibleHeight / 5.0) * (compact ? 0.62 : 0.94);

          for (const fc of rig.floatingCookies) {
            const bobY = prefersReducedMotion
              ? 0
              : Math.sin(elapsed * fc.speed + fc.phase) * 0.08;
            const bobRot = prefersReducedMotion
              ? 0
              : Math.cos(elapsed * fc.speed * 0.7 + fc.phase) * 0.08;
            const s = fc.baseScale * heroScaleBase * displayedHeroVis;

            fc.mesh.position.set(
              fc.basePos.x * spreadX * (visibleWidth / 8.0),
              (fc.basePos.y * spreadY + (compact ? 0.55 : 0.15) + bobY) * (visibleHeight / 5.0),
              fc.basePos.z
            );
            fc.mesh.rotation.set(
              fc.baseRot.x + bobRot,
              fc.baseRot.y + (prefersReducedMotion ? 0 : elapsed * 0.25),
              fc.baseRot.z
            );
            fc.mesh.scale.setScalar(Math.max(s, 0.001));
          }
        }

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('resize', handleResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        rig.dispose();
        envRT.dispose();
        renderer.dispose();
        rigRef.current = null;
        renderThumbRef.current = null;
      };
    }, []);

    if (webglUnavailable) {
      return (
        <div
          data-testid="tin-canvas-stage"
          className="fixed inset-0 z-[6] pointer-events-none flex items-center justify-center"
        >
          <div className="w-64 h-64 rounded-full border-4 border-[#E6B84C] bg-[#1B55DB] shadow-2xl flex flex-col items-center justify-center text-center p-6">
            <span className="font-[family-name:var(--font-wordmark)] text-4xl text-white">
              {brandName}
            </span>
            <span className="mt-2 text-xs font-medium text-white/80">
              {subtitle} · {size}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div
        ref={mountRef}
        data-testid="tin-canvas-stage"
        data-section="0"
        aria-hidden="true"
        className="fixed inset-0 z-[6] pointer-events-none"
      />
    );
  }
);

export default TinStageCanvas;
