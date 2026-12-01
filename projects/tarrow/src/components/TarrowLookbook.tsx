'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  LOOKS,
  MODEL_SHEET_HEIGHT,
  MODEL_SHEET_URL,
  MODEL_SHEET_WIDTH,
  PRODUCTS_BY_NAME,
} from '@/lib/tarrow-data';
import {
  clamp,
  computeDragRelease,
  computeLookNaturalSize,
  computeSlotButtonBounds,
  computeStageGeometry,
  evaluateRestingState,
  evaluateScrubState,
  evaluateTimedMove,
  fitPackshot,
  getGlideProgressAndSlope,
  getLayoutMode,
  mod6,
  smoothstep,
  snapWheelTarget,
  stepSpring,
  type LookVisualState,
  type StageGeometry,
  type TimedMoveConfig,
} from '@/lib/tarrow-engine';
import { BagIcon, SearchIcon } from './TarrowIcons';
import { TarrowPanel } from './TarrowPanel';

interface ScrubOffset {
  x: number;
  footRise: number;
  scale: number;
  opacity: number;
  blur: number;
}

export function TarrowLookbook() {
  const [panelLookIndex, setPanelLookIndex] = useState(0);
  const [bagCount, setBagCount] = useState(0);
  const [liveMessage, setLiveMessage] = useState('');
  const [slotLabels, setSlotLabels] = useState<string[]>(() =>
    [0, 1, 2, 3, 4].map((s) =>
      s === 0 ? `${LOOKS[0].name}, current look` : `Show the ${LOOKS[s].name} look`
    )
  );

  // DOM refs
  const stageRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const lookElsRef = useRef<Array<HTMLDivElement | null>>([
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const canvasElsRef = useRef<Array<HTMLCanvasElement | null>>([
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const slotBtnElsRef = useRef<Array<HTMLButtonElement | null>>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const headlineSpanRef = useRef<HTMLSpanElement | null>(null);
  const subtitleSpanRef = useRef<HTMLSpanElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const panelScrollRef = useRef<HTMLDivElement | null>(null);
  const panelContentRef = useRef<HTMLDivElement | null>(null);
  const panelListRef = useRef<HTMLDivElement | null>(null);
  const panelHeadingSpanRef = useRef<HTMLSpanElement | null>(null);
  const panelCountRef = useRef<HTMLSpanElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  // Engine mutable state (all inside refs so rAF never triggers React re-renders)
  const stateRef = useRef<{
    reducedMotion: boolean;
    imagesReady: boolean;
    sheetImg: HTMLImageElement | null;
    paintedScales: number[];
    geom: StageGeometry | null;
    natSizes: Array<{ width: number; height: number }>;
    frontIndex: number;
    shownLookIndex: number;
    renderedStates: LookVisualState[];
    motionMode: 'rest' | 'timed' | 'scrub';
    timedMove: TimedMoveConfig | null;
    // Scrub state
    P: number;
    velocity: number;
    target: number;
    shownP: number;
    takeoverTime: number;
    takeoverOffsets: ScrubOffset[] | null;
    wheelDir: number;
    wheelSnapTimer: number | null;
    snapPending: boolean;
    // Drag state
    pressActive: boolean;
    pointerId: number | null;
    pressStartX: number;
    dragStarted: boolean;
    dragOriginX: number;
    dragStartP: number;
    dragSamples: Array<{ t: number; P: number }>;
    swallowNextClick: boolean;
    // Panel swap
    panelSwapTimer: number | null;
    pendingPanelLook: number;
    panelSwapAnimateNext: boolean;
    // Smooth panel wheel
    panelWheelActive: boolean;
    panelWheelPos: number;
    panelWheelTarget: number;
    // Scrollbar thumb drag
    sbDragging: boolean;
    sbPointerId: number | null;
    sbStartY: number;
    sbStartScroll: number;
    // Name pill
    hoverSlot: number | null;
    focusSlot: number | null;
    pillOpacity: number;
    pillDisplayedLook: number | null;
    pillNamedAtMoveStart: number | null;
    // Autoplay
    nextAutoplayAt: number;
    autoplayTimer: number | null;
    panelHovered: boolean;
    lastPanelTouch: number;
    // Loop timing
    lastFrameTime: number;
    rafId: number | null;
  }>({
    reducedMotion: false,
    imagesReady: false,
    sheetImg: null,
    paintedScales: [-1, -1, -1, -1, -1, -1],
    geom: null,
    natSizes: LOOKS.map(() => ({ width: 0, height: 0 })),
    frontIndex: 0,
    shownLookIndex: 0,
    renderedStates: [],
    motionMode: 'rest',
    timedMove: null,
    P: 0,
    velocity: 0,
    target: 0,
    shownP: 0,
    takeoverTime: 0,
    takeoverOffsets: null,
    wheelDir: 0,
    wheelSnapTimer: null,
    snapPending: false,
    pressActive: false,
    pointerId: null,
    pressStartX: 0,
    dragStarted: false,
    dragOriginX: 0,
    dragStartP: 0,
    dragSamples: [],
    swallowNextClick: false,
    panelSwapTimer: null,
    pendingPanelLook: 0,
    panelSwapAnimateNext: false,
    panelWheelActive: false,
    panelWheelPos: 0,
    panelWheelTarget: 0,
    sbDragging: false,
    sbPointerId: null,
    sbStartY: 0,
    sbStartScroll: 0,
    hoverSlot: null,
    focusSlot: null,
    pillOpacity: 0,
    pillDisplayedLook: null,
    pillNamedAtMoveStart: null,
    nextAutoplayAt: 0,
    autoplayTimer: null,
    panelHovered: false,
    lastPanelTouch: 0,
    lastFrameTime: 0,
    rafId: null,
  });

  // Helper: update slot accessible labels
  const updateSlotLabels = useCallback((frontIdx: number) => {
    setSlotLabels(
      [0, 1, 2, 3, 4].map((s) => {
        const look = LOOKS[mod6(frontIdx + s)];
        return s === 0
          ? `${look.name}, current look`
          : `Show the ${look.name} look`;
      })
    );
  }, []);

  // Helper: update custom scrollbar thumb
  const updateScrollbar = useCallback(() => {
    const scrollEl = panelScrollRef.current;
    const trackEl = trackRef.current;
    const thumbEl = thumbRef.current;
    if (!scrollEl || !trackEl || !thumbEl) return;

    const viewH = scrollEl.clientHeight;
    const contentH = scrollEl.scrollHeight;
    const maxScroll = contentH - viewH;

    if (maxScroll <= 1) {
      trackEl.hidden = true;
      return;
    }

    trackEl.hidden = false;
    const thumbH = Math.max(28, (viewH * viewH) / contentH);
    const ratio = clamp(scrollEl.scrollTop / maxScroll, 0, 1);
    const thumbY = ratio * (viewH - thumbH);

    thumbEl.style.height = `${thumbH.toFixed(2)}px`;
    thumbEl.style.transform = `translate3d(0, ${thumbY.toFixed(2)}px, 0)`;
  }, []);

  // Helper: refit all visible packshots
  const refitPackshots = useCallback(() => {
    const listEl = panelListRef.current;
    if (!listEl) return;

    const areas = listEl.querySelectorAll<HTMLElement>('[data-pack-area]');
    areas.forEach((area) => {
      const name = area.getAttribute('data-pack-area');
      if (!name) return;
      const product = PRODUCTS_BY_NAME[name];
      const sprite = area.querySelector<HTMLElement>('[data-pack-sprite]');
      if (!product || !sprite) return;

      const areaW = area.clientWidth;
      const areaH = area.clientHeight;
      if (areaW <= 0 || areaH <= 0) return;

      const fit = fitPackshot(product.box, areaW, areaH);
      sprite.style.width = `${fit.width.toFixed(2)}px`;
      sprite.style.height = `${fit.height.toFixed(2)}px`;
      sprite.style.backgroundSize = `${fit.bgWidth.toFixed(2)}px ${fit.bgHeight.toFixed(2)}px`;
      sprite.style.backgroundPosition = `${fit.bgX.toFixed(2)}px ${fit.bgY.toFixed(2)}px`;
    });

    updateScrollbar();
  }, [updateScrollbar]);

  // Refit packshots and animate fade-in whenever panelLookIndex commits
  useLayoutEffect(() => {
    const st = stateRef.current;
    const scrollEl = panelScrollRef.current;
    const listEl = panelListRef.current;

    if (scrollEl) {
      st.panelWheelActive = false;
      scrollEl.scrollTop = 0;
    }

    refitPackshots();

    if (listEl && st.panelSwapAnimateNext) {
      st.panelSwapAnimateNext = false;
      listEl.style.opacity = '';
      if (!st.reducedMotion && typeof listEl.animate === 'function') {
        listEl.animate([{ opacity: 0.35 }, { opacity: 1 }], {
          duration: 30,
          easing: 'linear',
        });
      }
    }
  }, [panelLookIndex, refitPackshots]);

  // Helper: schedule panel swap
  const requestPanelSwap = useCallback(
    (newFrontIdx: number) => {
      const st = stateRef.current;
      st.pendingPanelLook = newFrontIdx;
      st.shownLookIndex = newFrontIdx;
      updateSlotLabels(newFrontIdx);

      const listEl = panelListRef.current;

      if (st.reducedMotion) {
        if (st.panelSwapTimer !== null) {
          window.clearTimeout(st.panelSwapTimer);
          st.panelSwapTimer = null;
        }
        if (listEl) listEl.style.opacity = '';
        st.panelSwapAnimateNext = false;
        setPanelLookIndex(newFrontIdx);
        const scrollEl = panelScrollRef.current;
        if (scrollEl) {
          st.panelWheelActive = false;
          scrollEl.scrollTop = 0;
        }
        return;
      }

      if (listEl) {
        listEl.style.opacity = '0';
      }

      // If a swap is already waiting, do not restart the 40ms timer
      if (st.panelSwapTimer !== null) {
        return;
      }

      st.panelSwapTimer = window.setTimeout(() => {
        st.panelSwapTimer = null;
        const targetLook = st.pendingPanelLook;
        st.panelSwapAnimateNext = true;

        setPanelLookIndex((prev) => {
          if (prev === targetLook) {
            // Same look returned before 40ms elapsed: restore visibility manually
            st.panelSwapAnimateNext = false;
            const scrollEl = panelScrollRef.current;
            if (scrollEl) {
              st.panelWheelActive = false;
              scrollEl.scrollTop = 0;
            }
            refitPackshots();
            if (panelListRef.current) {
              panelListRef.current.style.opacity = '';
              if (typeof panelListRef.current.animate === 'function') {
                panelListRef.current.animate(
                  [{ opacity: 0.35 }, { opacity: 1 }],
                  { duration: 30, easing: 'linear' }
                );
              }
            }
            return prev;
          }
          return targetLook;
        });
      }, 40);
    },
    [refitPackshots, updateSlotLabels]
  );

  // Helper: check if autoplay should be paused right now
  const isAutoplayPaused = useCallback((now: number) => {
    const st = stateRef.current;
    if (st.reducedMotion || !st.imagesReady) return true;
    if (document.hidden) return true;
    if (st.dragStarted || st.pressActive || st.motionMode === 'scrub') {
      return true;
    }
    if (st.panelHovered) return true;
    if (st.lastPanelTouch > 0 && now - st.lastPanelTouch < 6000) return true;
    const panelEl = panelRef.current;
    if (panelEl && (panelEl.matches(':hover') || panelEl.querySelector(':focus-visible'))) {
      return true;
    }
    return false;
  }, []);

  // Helper: reset autoplay timer
  const resetAutoplayTimer = useCallback((now?: number) => {
    const st = stateRef.current;
    const t = now ?? performance.now();
    st.nextAutoplayAt = t + 2000;
  }, []);

  // Helper: paint canvases when backing scale changes
  const paintLookCanvases = useCallback(() => {
    const st = stateRef.current;
    const img = st.sheetImg;
    const geom = st.geom;
    if (!img || !geom) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sxScale = img.naturalWidth / MODEL_SHEET_WIDTH;
    const syScale = img.naturalHeight / MODEL_SHEET_HEIGHT;

    for (let i = 0; i < LOOKS.length; i++) {
      const look = LOOKS[i];
      const canvas = canvasElsRef.current[i];
      if (!canvas) continue;

      const nat = st.natSizes[i];
      const backingScale = Math.min(1, (nat.height * dpr) / look.crop.h);

      if (Math.abs(st.paintedScales[i] - backingScale) < 1e-4) {
        continue;
      }

      const w = Math.max(1, Math.round(look.crop.w * backingScale));
      const h = Math.max(1, Math.round(look.crop.h * backingScale));
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d');
      if (!ctx) continue;

      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        img,
        look.crop.x * sxScale,
        look.crop.y * syScale,
        look.crop.w * sxScale,
        look.crop.h * syScale,
        0,
        0,
        w,
        h
      );

      if (look.cutouts.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        for (const poly of look.cutouts) {
          ctx.beginPath();
          for (let p = 0; p < poly.length; p++) {
            const [px, py] = poly[p];
            const cx = (px - look.crop.x) * backingScale;
            const cy = (py - look.crop.y) * backingScale;
            if (p === 0) ctx.moveTo(cx, cy);
            else ctx.lineTo(cx, cy);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      st.paintedScales[i] = backingScale;
    }
  }, []);

  // Helper: apply LookVisualState[] to the 6 look DOM nodes
  const renderLooksToDom = useCallback((states: LookVisualState[]) => {
    const st = stateRef.current;
    const geom = st.geom;
    if (!geom) return;

    const { width: W, floor, S } = geom;

    for (let i = 0; i < 6; i++) {
      const el = lookElsRef.current[i];
      const s = states[i];
      const nat = st.natSizes[i];
      if (!el || !s) continue;

      const left = s.x * W - (nat.width * s.scale) / 2;
      const top = floor - s.footRise * S - nat.height * s.scale;

      el.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${s.scale.toFixed(5)})`;
      el.style.opacity = clamp(s.opacity, 0, 1).toFixed(4);
      el.style.zIndex = String(s.zIndex);

      if (s.blur > 0.05) {
        const radius = (s.blur * (S / 592)) / Math.max(s.scale, 0.4);
        el.style.filter = `blur(${radius.toFixed(2)}px)`;
      } else {
        el.style.filter = '';
      }
    }

    st.renderedStates = states;
  }, []);

  // Helper: compute layout geometry, size look boxes, position slot buttons, repaint canvases
  const layoutStage = useCallback(() => {
    const st = stateRef.current;
    const stageEl = stageRef.current;
    const introEl = introRef.current;
    if (!stageEl || !introEl) return;

    const W = stageEl.clientWidth;
    const H = stageEl.clientHeight;
    if (W <= 0 || H <= 0) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mode = getLayoutMode(vw, vh);

    const titleBottom = introEl.offsetTop + introEl.offsetHeight;
    const introRight = introEl.offsetLeft + introEl.offsetWidth;
    const pillH = pillRef.current ? pillRef.current.offsetHeight : 22;

    const geom = computeStageGeometry({
      mode,
      stageWidth: W,
      stageHeight: H,
      titleBottom,
      introRight,
      pillHeight: pillH > 0 ? pillH : 22,
    });

    st.geom = geom;

    for (let i = 0; i < LOOKS.length; i++) {
      const nat = computeLookNaturalSize(LOOKS[i].crop, geom.S);
      st.natSizes[i] = nat;
      const el = lookElsRef.current[i];
      if (el) {
        el.style.width = `${nat.width.toFixed(2)}px`;
        el.style.height = `${nat.height.toFixed(2)}px`;
      }
    }

    const btnBounds = computeSlotButtonBounds(geom);
    for (let s = 0; s < 5; s++) {
      const btn = slotBtnElsRef.current[s];
      const b = btnBounds[s];
      if (btn && b) {
        btn.style.left = `${b.left.toFixed(2)}px`;
        btn.style.top = `${b.top.toFixed(2)}px`;
        btn.style.width = `${b.width.toFixed(2)}px`;
        btn.style.height = `${b.height.toFixed(2)}px`;
      }
    }

    if (st.sheetImg) {
      paintLookCanvases();
    }

    // Re-render current states at new geometry immediately
    if (st.motionMode === 'rest') {
      renderLooksToDom(evaluateRestingState(st.frontIndex, geom.slots));
    } else if (st.motionMode === 'scrub') {
      renderLooksToDom(evaluateScrubState(st.P, st.velocity, geom.slots));
    } else if (st.timedMove) {
      const { states } = evaluateTimedMove(
        st.timedMove,
        performance.now() - st.timedMove.startTime,
        geom.slots
      );
      renderLooksToDom(states);
    }

    refitPackshots();
  }, [paintLookCanvases, refitPackshots, renderLooksToDom]);

  // Helper: announce look change for user-initiated actions
  const announceLook = useCallback((lookIdx: number) => {
    const look = LOOKS[lookIdx];
    setLiveMessage(`${look.name}, ${look.pieces.length} pieces`);
  }, []);

  // Motion A: Start timed advance by k slots (1..4)
  const startTimedAdvance = useCallback(
    (k: number, userInitiated: boolean) => {
      const st = stateRef.current;
      const geom = st.geom;
      if (!geom || k <= 0) return;

      if (st.wheelSnapTimer !== null) {
        window.clearTimeout(st.wheelSnapTimer);
        st.wheelSnapTimer = null;
        st.snapPending = false;
      }

      const now = performance.now();
      const oldFront = st.shownLookIndex;
      const newFront = mod6(oldFront + k);

      if (st.reducedMotion) {
        st.motionMode = 'rest';
        st.timedMove = null;
        st.frontIndex = newFront;
        renderLooksToDom(evaluateRestingState(newFront, geom.slots));
        requestPanelSwap(newFront);
        if (userInitiated) announceLook(newFront);
        resetAutoplayTimer(now);
        return;
      }

      // Capture exact current rendered states so interrupting any move never jumps
      const currentStates =
        st.renderedStates.length === 6
          ? st.renderedStates
          : evaluateRestingState(oldFront, geom.slots);

      const oldSlots: number[] = [];
      const newSlots: number[] = [];
      for (let i = 0; i < 6; i++) {
        const os = mod6(i - oldFront);
        oldSlots.push(os);
        newSlots.push(mod6(os - k));
      }

      st.timedMove = {
        startTime: now,
        k,
        oldFront,
        newFront,
        starts: currentStates.map((s) => ({
          x: s.x,
          footRise: s.footRise,
          scale: s.scale,
          opacity: s.opacity,
        })),
        oldSlots,
        newSlots,
      };

      // Record pill look riding through first 270ms of timed move
      st.pillNamedAtMoveStart =
        st.pillOpacity > 0.05 ? st.pillDisplayedLook : null;

      st.frontIndex = newFront;
      st.motionMode = 'timed';
      st.takeoverOffsets = null;

      // Apply immediate z-index and frame 0
      const { states } = evaluateTimedMove(st.timedMove, 0, geom.slots);
      renderLooksToDom(states);

      requestPanelSwap(newFront);
      if (userInitiated) {
        announceLook(newFront);
        resetAutoplayTimer(now);
      }
    },
    [announceLook, renderLooksToDom, requestPanelSwap, resetAutoplayTimer]
  );

  // Motion B: Take over into continuous scrub mode from rest or timed move
  const takeOverScrub = useCallback((now: number) => {
    const st = stateRef.current;
    const geom = st.geom;
    if (!geom) return;
    if (st.motionMode === 'scrub') return;

    let P = st.frontIndex;
    let velocity = 0;

    if (st.motionMode === 'timed' && st.timedMove && st.timedMove.k === 1) {
      const elapsed = now - st.timedMove.startTime;
      const { progress, slopePerSec } = getGlideProgressAndSlope(elapsed);
      P = st.frontIndex - 1 + progress;
      velocity = slopePerSec;
    }

    const currentRendered =
      st.renderedStates.length === 6
        ? st.renderedStates
        : evaluateRestingState(st.frontIndex, geom.slots);

    const stateAtP = evaluateScrubState(P, velocity, geom.slots);

    const offsets: ScrubOffset[] = [];
    for (let i = 0; i < 6; i++) {
      offsets.push({
        x: currentRendered[i].x - stateAtP[i].x,
        footRise: currentRendered[i].footRise - stateAtP[i].footRise,
        scale: currentRendered[i].scale - stateAtP[i].scale,
        opacity: currentRendered[i].opacity - stateAtP[i].opacity,
        blur: currentRendered[i].blur - stateAtP[i].blur,
      });
    }

    st.motionMode = 'scrub';
    st.timedMove = null;
    st.P = P;
    st.velocity = velocity;
    st.target = st.frontIndex;
    st.shownP = st.frontIndex;
    st.takeoverTime = now;
    st.takeoverOffsets = offsets;
    st.wheelDir = 0;
  }, []);

  // Helper: check panel swap during continuous scrubbing
  const checkScrubPanelSwap = useCallback(
    (P: number) => {
      const st = stateRef.current;
      if (Math.abs(P - st.shownP) > 0.54) {
        const nearest = Math.round(P);
        st.shownP = nearest;
        const nextIdx = mod6(nearest);
        st.frontIndex = nextIdx;
        requestPanelSwap(nextIdx);
      }
    },
    [requestPanelSwap]
  );

  // Main single rAF loop
  useEffect(() => {
    const st = stateRef.current;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    st.reducedMotion = mql.matches;

    const handleMqlChange = (e: MediaQueryListEvent) => {
      st.reducedMotion = e.matches;
      if (e.matches) {
        document.body.classList.remove('intro-wait');
      }
    };
    mql.addEventListener('change', handleMqlChange);

    // Opening animation setup
    let introStarted = false;
    const runIntroAnimations = () => {
      if (introStarted) return;
      introStarted = true;
      document.body.classList.remove('intro-wait');

      if (st.reducedMotion) return;

      const targets: Array<{ el: HTMLElement | null; delay: number }> = [
        { el: wordmarkRef.current, delay: 0 },
        { el: headlineSpanRef.current, delay: 75 },
        { el: subtitleSpanRef.current, delay: 150 },
        { el: panelHeadingSpanRef.current, delay: 225 },
        { el: panelCountRef.current, delay: 300 },
      ];

      const anims: Animation[] = [];
      for (const { el, delay } of targets) {
        if (!el || typeof el.animate !== 'function') continue;
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translateY(45%)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 950,
            delay,
            easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
            fill: 'backwards',
          }
        );
        anims.push(anim);
      }

      // Force-finish each animation after 2200 ms so throttled tabs never show blank text
      window.setTimeout(() => {
        for (const a of anims) {
          try {
            a.finish();
          } catch {
            // already finished
          }
        }
      }, 2200);
    };

    if (!st.reducedMotion) {
      document.body.classList.add('intro-wait');
    }

    const introFailsafe = window.setTimeout(() => {
      document.body.classList.remove('intro-wait');
    }, 2500);

    // Initial layout immediately
    layoutStage();

    // Re-run layout when fonts are ready, then play opening text entrance
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        layoutStage();
        runIntroAnimations();
      });
    } else {
      runIntroAnimations();
    }

    // Load model sheet (up to 3 attempts, 700ms apart)
    let cancelled = false;
    let retryTimer: number | null = null;

    const loadModelSheet = (attempt: number) => {
      if (cancelled) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        if (cancelled) return;
        st.sheetImg = img;
        st.paintedScales = [-1, -1, -1, -1, -1, -1];
        layoutStage();
        paintLookCanvases();

        // Make all 6 looks visible at once (no entrance animation)
        for (let i = 0; i < 6; i++) {
          lookElsRef.current[i]?.classList.add('is-ready');
        }

        st.imagesReady = true;
        document.documentElement.dataset.ready = 'true';
        const now = performance.now();
        st.nextAutoplayAt = now + 2000;
      };

      img.onerror = () => {
        if (cancelled) return;
        if (attempt < 3) {
          retryTimer = window.setTimeout(() => {
            loadModelSheet(attempt + 1);
          }, 700);
        }
      };

      img.src = MODEL_SHEET_URL;
    };

    loadModelSheet(1);

    // ResizeObservers for stage and panel content
    const stageObserver = new ResizeObserver(() => {
      layoutStage();
    });
    if (stageRef.current) {
      stageObserver.observe(stageRef.current);
    }

    const panelContentObserver = new ResizeObserver(() => {
      refitPackshots();
    });
    if (panelContentRef.current) {
      panelContentObserver.observe(panelContentRef.current);
    }

    const handleWindowResize = () => {
      layoutStage();
    };
    window.addEventListener('resize', handleWindowResize);

    // Visibility changes restart autoplay timer
    const handleVisibilityChange = () => {
      resetAutoplayTimer();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Panel native scroll & keyboard/touch listeners
    const scrollEl = panelScrollRef.current;
    const handlePanelScroll = () => {
      updateScrollbar();
      resetAutoplayTimer();
    };
    const handlePanelWheel = (e: WheelEvent) => {
      e.stopPropagation();
      resetAutoplayTimer();
      if (st.reducedMotion) return;
      if (e.ctrlKey) return;
      if (!scrollEl) return;

      e.preventDefault();

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= scrollEl.clientHeight;

      const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
      if (!st.panelWheelActive) {
        st.panelWheelPos = scrollEl.scrollTop;
        st.panelWheelTarget = scrollEl.scrollTop;
        st.panelWheelActive = true;
      }
      st.panelWheelTarget = clamp(st.panelWheelTarget + delta, 0, maxScroll);
    };
    const cancelPanelWheel = () => {
      st.panelWheelActive = false;
    };

    if (scrollEl) {
      scrollEl.addEventListener('scroll', handlePanelScroll, { passive: true });
      scrollEl.addEventListener('wheel', handlePanelWheel, { passive: false });
      scrollEl.addEventListener('keydown', cancelPanelWheel);
      scrollEl.addEventListener('touchstart', cancelPanelWheel, { passive: true });
    }

    // Stage wheel listener (passive: false so we can preventDefault)
    const stageEl = stageRef.current;
    const handleStageWheel = (e: WheelEvent) => {
      if (st.dragStarted) return;
      if (e.ctrlKey) return;

      e.preventDefault();

      const rawDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (rawDelta === 0) return;

      let deltaPx = rawDelta;
      if (e.deltaMode === 1) deltaPx *= 32;
      else if (e.deltaMode === 2) deltaPx *= 300;

      const dir = deltaPx > 0 ? 1 : -1;
      const now = performance.now();

      // Clear panel touch wait
      st.lastPanelTouch = 0;

      if (st.reducedMotion) {
        const base = st.frontIndex;
        const rawTarget = base + clamp(deltaPx / 300, -6, 6);
        const snapped = snapWheelTarget(rawTarget, dir);
        const nextFront = mod6(snapped);
        if (nextFront !== st.frontIndex && st.geom) {
          st.frontIndex = nextFront;
          renderLooksToDom(evaluateRestingState(nextFront, st.geom.slots));
          requestPanelSwap(nextFront);
          announceLook(nextFront);
        }
        resetAutoplayTimer(now);
        return;
      }

      takeOverScrub(now);

      if (st.wheelDir !== 0 && dir !== st.wheelDir) {
        st.target = Math.round(st.P);
      }
      st.wheelDir = dir;
      st.target = clamp(st.target + deltaPx / 300, st.P - 6, st.P + 6);
      st.snapPending = true;

      if (st.wheelSnapTimer !== null) {
        window.clearTimeout(st.wheelSnapTimer);
      }
      st.wheelSnapTimer = window.setTimeout(() => {
        st.wheelSnapTimer = null;
        st.snapPending = false;
        const snapped = snapWheelTarget(st.target, st.wheelDir || 1);
        st.target = snapped;
        const destLook = mod6(snapped);
        if (destLook !== st.shownLookIndex) {
          announceLook(destLook);
        }
      }, 130);

      resetAutoplayTimer(now);
    };

    // Swallow click on stage after drag
    const handleStageClickCapture = (e: MouseEvent) => {
      if (st.swallowNextClick) {
        st.swallowNextClick = false;
        e.preventDefault();
        e.stopPropagation();
      }
    };

    if (stageEl) {
      stageEl.addEventListener('wheel', handleStageWheel, { passive: false });
      stageEl.addEventListener('click', handleStageClickCapture, true);
    }

    // Single rAF loop
    st.lastFrameTime = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.max(0, now - st.lastFrameTime);
      st.lastFrameTime = now;
      const dtSec = dtMs / 1000;

      const geom = st.geom;

      // 1. Autoplay check (2000ms start-to-start)
      if (st.imagesReady && !st.reducedMotion) {
        if (isAutoplayPaused(now)) {
          st.nextAutoplayAt = now + 2000;
        } else if (now >= st.nextAutoplayAt) {
          st.nextAutoplayAt = now + 2000;
          startTimedAdvance(1, false);
        }
      }

      // 2. Smooth panel wheel scrolling
      if (st.panelWheelActive && scrollEl) {
        const cappedDt = Math.min(dtMs, 64);
        const alpha = 1 - Math.exp(-cappedDt / 70);
        const nextPos =
          st.panelWheelPos + (st.panelWheelTarget - st.panelWheelPos) * alpha;

        if (Math.abs(st.panelWheelTarget - nextPos) < 1) {
          st.panelWheelPos = st.panelWheelTarget;
          scrollEl.scrollTop = st.panelWheelTarget;
          st.panelWheelActive = false;
        } else {
          st.panelWheelPos = nextPos;
          scrollEl.scrollTop = nextPos;
        }
        updateScrollbar();
      }

      // 3. Look motion (Motion A or Motion B)
      if (geom) {
        if (st.motionMode === 'timed' && st.timedMove) {
          const elapsed = now - st.timedMove.startTime;
          const { states, done } = evaluateTimedMove(
            st.timedMove,
            elapsed,
            geom.slots
          );
          renderLooksToDom(states);
          if (done) {
            st.motionMode = 'rest';
            st.timedMove = null;
            st.pillNamedAtMoveStart = null;
          }
        } else if (st.motionMode === 'scrub') {
          if (!st.dragStarted) {
            const stepped = stepSpring(st.P, st.velocity, st.target, dtSec);
            st.P = stepped.P;
            st.velocity = stepped.velocity;

            checkScrubPanelSwap(st.P);

            if (
              !st.snapPending &&
              Math.abs(st.P - st.target) < 0.002 &&
              Math.abs(st.velocity) < 0.03
            ) {
              const finalFront = mod6(Math.round(st.target));
              st.frontIndex = finalFront;
              st.motionMode = 'rest';
              st.takeoverOffsets = null;
              st.velocity = 0;
              renderLooksToDom(evaluateRestingState(finalFront, geom.slots));
              if (st.shownLookIndex !== finalFront) {
                requestPanelSwap(finalFront);
              }
              resetAutoplayTimer(now);
            }
          }

          if (st.motionMode === 'scrub') {
            const baseStates = evaluateScrubState(
              st.P,
              st.velocity,
              geom.slots
            );

            if (st.takeoverOffsets) {
              const blendT = clamp((now - st.takeoverTime) / 280, 0, 1);
              const weight = 1 - smoothstep(blendT);
              if (blendT >= 1) {
                st.takeoverOffsets = null;
              } else {
                for (let i = 0; i < 6; i++) {
                  const off = st.takeoverOffsets[i];
                  baseStates[i].x += off.x * weight;
                  baseStates[i].footRise += off.footRise * weight;
                  baseStates[i].scale += off.scale * weight;
                  baseStates[i].opacity += off.opacity * weight;
                  baseStates[i].blur = Math.max(
                    0,
                    baseStates[i].blur + off.blur * weight
                  );
                }
              }
            }

            renderLooksToDom(baseStates);
          }
        }
      }

      // 4. Name pill tracking & animation
      const pillEl = pillRef.current;
      if (pillEl && geom && st.renderedStates.length === 6) {
        const activeSlot =
          st.hoverSlot !== null ? st.hoverSlot : st.focusSlot;

        let desiredLook: number | null =
          activeSlot !== null ? mod6(st.shownLookIndex + activeSlot) : null;
        let forceHide = false;

        if (st.dragStarted) {
          forceHide = true;
        } else if (
          st.motionMode === 'scrub' &&
          Math.abs(st.velocity) > 0.35
        ) {
          forceHide = true;
        } else if (st.motionMode === 'timed' && st.timedMove) {
          const elapsed = now - st.timedMove.startTime;
          if (elapsed < 270) {
            if (st.pillNamedAtMoveStart !== null) {
              desiredLook = st.pillNamedAtMoveStart;
            } else {
              forceHide = true;
            }
          } else if (elapsed < 540) {
            forceHide = true;
          }
        }

        let targetOp = 0;
        if (forceHide || desiredLook === null) {
          targetOp = 0;
        } else if (desiredLook === st.pillDisplayedLook) {
          targetOp = 1;
        } else if (st.pillOpacity < 0.05) {
          st.pillDisplayedLook = desiredLook;
          pillEl.textContent = LOOKS[desiredLook].name;
          targetOp = 1;
        } else {
          // Fade out old name first; switch text only when opacity < 0.05
          targetOp = 0;
        }

        const step = dtMs > 0 ? dtMs / 150 : 1;
        if (st.pillOpacity < targetOp) {
          st.pillOpacity = Math.min(targetOp, st.pillOpacity + step);
        } else if (st.pillOpacity > targetOp) {
          st.pillOpacity = Math.max(targetOp, st.pillOpacity - step);
        }

        if (st.pillOpacity < 0.05 && desiredLook !== null && !forceHide && desiredLook !== st.pillDisplayedLook) {
          st.pillDisplayedLook = desiredLook;
          pillEl.textContent = LOOKS[desiredLook].name;
        }

        if (st.pillDisplayedLook !== null && st.pillOpacity > 0.001) {
          const lookState = st.renderedStates[st.pillDisplayedLook];
          const nat = st.natSizes[st.pillDisplayedLook];
          const pillW = pillEl.offsetWidth;
          const pillH = pillEl.offsetHeight || 22;

          const manCenterX = lookState.x * geom.width;
          const manTop =
            geom.floor -
            lookState.footRise * geom.S -
            nat.height * lookState.scale;

          const pillX = clamp(manCenterX - pillW / 2, 6, geom.width - pillW - 6);
          const pillY = Math.max(
            4,
            manTop - (lookState.scale * geom.S * 0.035 + 6) - pillH
          );
          const sy = 0.35 + 0.65 * smoothstep(st.pillOpacity);

          pillEl.style.transform = `translate3d(${pillX.toFixed(2)}px, ${pillY.toFixed(2)}px, 0) scaleY(${sy.toFixed(4)})`;
          pillEl.style.opacity = st.pillOpacity.toFixed(4);
        } else {
          pillEl.style.opacity = '0';
        }
      }

      st.rafId = window.requestAnimationFrame(tick);
    };

    st.rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      window.clearTimeout(introFailsafe);
      if (st.rafId !== null) window.cancelAnimationFrame(st.rafId);
      if (st.wheelSnapTimer !== null) window.clearTimeout(st.wheelSnapTimer);
      if (st.panelSwapTimer !== null) window.clearTimeout(st.panelSwapTimer);
      mql.removeEventListener('change', handleMqlChange);
      stageObserver.disconnect();
      panelContentObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (scrollEl) {
        scrollEl.removeEventListener('scroll', handlePanelScroll);
        scrollEl.removeEventListener('wheel', handlePanelWheel);
        scrollEl.removeEventListener('keydown', cancelPanelWheel);
        scrollEl.removeEventListener('touchstart', cancelPanelWheel);
      }
      if (stageEl) {
        stageEl.removeEventListener('wheel', handleStageWheel);
        stageEl.removeEventListener('click', handleStageClickCapture, true);
      }
    };
  }, [
    announceLook,
    checkScrubPanelSwap,
    isAutoplayPaused,
    layoutStage,
    paintLookCanvases,
    refitPackshots,
    renderLooksToDom,
    requestPanelSwap,
    resetAutoplayTimer,
    startTimedAdvance,
    takeOverScrub,
    updateScrollbar,
  ]);

  // Stage pointer drag handlers
  const finishStageDrag = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const st = stateRef.current;
      if (!st.pressActive || e.pointerId !== st.pointerId) return;

      const wasDrag = st.dragStarted;
      st.pressActive = false;
      st.pointerId = null;
      st.dragStarted = false;

      const stageEl = stageRef.current;
      if (stageEl) {
        stageEl.classList.remove('is-dragging');
        if (wasDrag && stageEl.hasPointerCapture(e.pointerId)) {
          stageEl.releasePointerCapture(e.pointerId);
        }
      }

      if (!wasDrag) return;

      // Swallow the synthetic click following a drag
      st.swallowNextClick = true;
      window.setTimeout(() => {
        st.swallowNextClick = false;
      }, 0);

      const now = performance.now();
      const samples = st.dragSamples;
      let vel = 0;

      if (samples.length >= 2) {
        const last = samples[samples.length - 1];
        if (now - last.t <= 90) {
          const first = samples[0];
          const dtSpan = Math.max((last.t - first.t) / 1000, 0.05);
          vel = (last.P - first.P) / dtSpan;
        }
      }

      const release = computeDragRelease({
        P: st.P,
        dragStartP: st.dragStartP,
        velocity: vel,
      });

      const destLook = mod6(release.target);

      if (st.reducedMotion && st.geom) {
        st.motionMode = 'rest';
        st.frontIndex = destLook;
        st.velocity = 0;
        renderLooksToDom(evaluateRestingState(destLook, st.geom.slots));
        if (st.shownLookIndex !== destLook) {
          requestPanelSwap(destLook);
          announceLook(destLook);
        }
        resetAutoplayTimer(now);
        return;
      }

      st.target = release.target;
      st.velocity = release.velocity;
      st.snapPending = false;

      if (destLook !== mod6(Math.round(st.dragStartP))) {
        announceLook(destLook);
      }
      resetAutoplayTimer(now);
    },
    [announceLook, renderLooksToDom, requestPanelSwap, resetAutoplayTimer]
  );

  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const targetEl = e.target as Element | null;
      if (targetEl?.closest('.tarrow-tools')) return;

      const st = stateRef.current;
      st.lastPanelTouch = 0;
      st.pressActive = true;
      st.pointerId = e.pointerId;
      st.pressStartX = e.clientX;
      st.dragStarted = false;
      st.dragSamples = [];
      resetAutoplayTimer();
    },
    [resetAutoplayTimer]
  );

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const st = stateRef.current;
      if (!st.pressActive || e.pointerId !== st.pointerId) return;

      // Move with no primary button held -> treat as release
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        finishStageDrag(e);
        return;
      }

      const geom = st.geom;
      if (!geom) return;

      const now = performance.now();

      if (!st.dragStarted) {
        if (Math.abs(e.clientX - st.pressStartX) < 6) return;

        st.dragStarted = true;
        const stageEl = stageRef.current;
        if (stageEl) {
          stageEl.setPointerCapture(e.pointerId);
          stageEl.classList.add('is-dragging');
        }

        if (st.wheelSnapTimer !== null) {
          window.clearTimeout(st.wheelSnapTimer);
          st.wheelSnapTimer = null;
          st.snapPending = false;
        }

        takeOverScrub(now);
        st.dragOriginX = e.clientX;
        st.dragStartP = st.P;
        st.dragSamples = [{ t: now, P: st.P }];
      }

      const pxPerLook = ((geom.slots[0].x - geom.slots[4].x) / 4) * geom.width;
      if (pxPerLook <= 0) return;

      const nextP = st.dragStartP + (e.clientX - st.dragOriginX) / pxPerLook;
      st.P = nextP;

      st.dragSamples.push({ t: now, P: nextP });
      const cutoff = now - 100;
      while (st.dragSamples.length > 2 && st.dragSamples[0].t < cutoff) {
        st.dragSamples.shift();
      }

      if (st.dragSamples.length >= 2) {
        const first = st.dragSamples[0];
        const last = st.dragSamples[st.dragSamples.length - 1];
        const dtSpan = Math.max((last.t - first.t) / 1000, 0.05);
        st.velocity = (last.P - first.P) / dtSpan;
      }

      checkScrubPanelSwap(nextP);
    },
    [checkScrubPanelSwap, finishStageDrag, takeOverScrub]
  );

  // Custom scrollbar track drag handlers
  const handleTrackPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const scrollEl = panelScrollRef.current;
      const trackEl = trackRef.current;
      if (!scrollEl || !trackEl) return;

      e.preventDefault();
      e.stopPropagation();

      const st = stateRef.current;
      st.panelWheelActive = false;
      st.sbDragging = true;
      st.sbPointerId = e.pointerId;
      st.sbStartY = e.clientY;
      st.sbStartScroll = scrollEl.scrollTop;
      trackEl.setPointerCapture(e.pointerId);
      resetAutoplayTimer();
    },
    [resetAutoplayTimer]
  );

  const handleTrackPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const st = stateRef.current;
      const scrollEl = panelScrollRef.current;
      if (!st.sbDragging || e.pointerId !== st.sbPointerId || !scrollEl) return;

      const viewH = scrollEl.clientHeight;
      const contentH = scrollEl.scrollHeight;
      if (viewH <= 0) return;

      const deltaY = e.clientY - st.sbStartY;
      const maxScroll = Math.max(0, contentH - viewH);
      scrollEl.scrollTop = clamp(
        st.sbStartScroll + (deltaY * contentH) / viewH,
        0,
        maxScroll
      );
      updateScrollbar();
      resetAutoplayTimer();
    },
    [resetAutoplayTimer, updateScrollbar]
  );

  const handleTrackPointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const st = stateRef.current;
      const trackEl = trackRef.current;
      if (!st.sbDragging || e.pointerId !== st.sbPointerId) return;

      st.sbDragging = false;
      st.sbPointerId = null;
      if (trackEl && trackEl.hasPointerCapture(e.pointerId)) {
        trackEl.releasePointerCapture(e.pointerId);
      }
    },
    []
  );

  // Bag increment
  const handleAddToBag = useCallback(() => {
    setBagCount((c) => c + 1);
    resetAutoplayTimer();
  }, [resetAutoplayTimer]);

  // Panel hover & touch pause handlers
  const handlePanelMouseEnter = useCallback(() => {
    stateRef.current.panelHovered = true;
  }, []);

  const handlePanelMouseLeave = useCallback(() => {
    stateRef.current.panelHovered = false;
    resetAutoplayTimer();
  }, [resetAutoplayTimer]);

  const handlePanelTouchActivity = useCallback(() => {
    stateRef.current.lastPanelTouch = performance.now();
  }, []);

  const bagLabel = `Bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`;

  return (
    <main className="tarrow-app">
      <section
        ref={stageRef}
        className="tarrow-stage"
        aria-label="Work ’26 looks"
        data-testid="stage"
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={finishStageDrag}
        onPointerCancel={finishStageDrag}
      >
        <div className="tarrow-plate" aria-hidden="true" />

        <header className="tarrow-header">
          <div
            ref={wordmarkRef}
            className="tarrow-wordmark"
            data-intro-anim="1"
            data-testid="wordmark"
          >
            TARROW
          </div>
          <div className="tarrow-tools">
            <button
              type="button"
              className="tarrow-tool-btn"
              aria-label="Search"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="tarrow-tool-btn"
              aria-label={bagLabel}
            >
              <BagIcon />
              <span
                className="tarrow-bag-badge"
                hidden={bagCount === 0}
                aria-hidden="true"
                data-testid="bag-badge"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </header>

        <div ref={introRef} className="tarrow-intro" data-testid="intro">
          <h1 className="tarrow-headline tarrow-line-clip">
            <span
              ref={headlineSpanRef}
              className="tarrow-line-inner"
              data-intro-anim="2"
            >
              Work <em>’26</em> Men
            </span>
          </h1>
          <p className="tarrow-subtitle tarrow-line-clip">
            <span
              ref={subtitleSpanRef}
              className="tarrow-line-inner"
              data-intro-anim="3"
            >
              Six looks, made for the job
            </span>
          </p>
        </div>

        <div className="tarrow-looks" aria-hidden="true" data-testid="looks">
          {LOOKS.map((look, i) => (
            <div
              key={look.name}
              ref={(el) => {
                lookElsRef.current[i] = el;
              }}
              className="tarrow-look"
              data-look-index={i}
              data-look-name={look.name}
            >
              <div
                className="tarrow-shadow"
                style={{
                  width: `${(look.shadowWidth * 100).toFixed(2)}%`,
                  left: `${((look.shadowCenter - look.shadowWidth / 2) * 100).toFixed(2)}%`,
                }}
              />
              <canvas
                ref={(el) => {
                  canvasElsRef.current[i] = el;
                }}
              />
            </div>
          ))}
        </div>

        {[0, 1, 2, 3, 4].map((slot) => (
          <button
            key={slot}
            ref={(el) => {
              slotBtnElsRef.current[slot] = el;
            }}
            type="button"
            className="tarrow-slot-btn"
            aria-label={slotLabels[slot]}
            data-slot={slot}
            onClick={() => {
              if (slot === 0) return;
              startTimedAdvance(slot, true);
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                stateRef.current.hoverSlot = slot;
              }
            }}
            onPointerMove={(e) => {
              if (e.pointerType === 'mouse') {
                stateRef.current.hoverSlot = slot;
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse' && stateRef.current.hoverSlot === slot) {
                stateRef.current.hoverSlot = null;
              }
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(':focus-visible')) {
                stateRef.current.focusSlot = slot;
              }
            }}
            onBlur={() => {
              if (stateRef.current.focusSlot === slot) {
                stateRef.current.focusSlot = null;
              }
            }}
          />
        ))}

        <div
          ref={pillRef}
          className="tarrow-pill"
          aria-hidden="true"
          data-testid="name-pill"
        />
      </section>

      <TarrowPanel
        lookIndex={panelLookIndex}
        onAddToBag={handleAddToBag}
        panelRef={panelRef}
        scrollRef={panelScrollRef}
        contentRef={panelContentRef}
        listRef={panelListRef}
        headingSpanRef={panelHeadingSpanRef}
        countRef={panelCountRef}
        trackRef={trackRef}
        thumbRef={thumbRef}
        onPanelMouseEnter={handlePanelMouseEnter}
        onPanelMouseLeave={handlePanelMouseLeave}
        onPanelTouchActivity={handlePanelTouchActivity}
        onTrackPointerDown={handleTrackPointerDown}
        onTrackPointerMove={handleTrackPointerMove}
        onTrackPointerUp={handleTrackPointerUp}
      />

      <div
        className="tarrow-sr-only"
        aria-live="polite"
        aria-atomic="true"
        data-testid="live-region"
      >
        {liveMessage}
      </div>
    </main>
  );
}
