import * as THREE from 'three';
import { LidMode, TinSizeId, TinTheme } from './showcase';

export interface TinAppearance {
  brandName: string;
  subtitle: string;
  size: TinSizeId;
  theme: TinTheme;
  lidMode: LidMode;
}

export interface ProceduralTinRig {
  root: THREE.Group;
  lidGroup: THREE.Group;
  floatingCookies: Array<{
    mesh: THREE.Object3D;
    basePos: THREE.Vector3;
    baseRot: THREE.Euler;
    phase: number;
    speed: number;
    baseScale: number;
  }>;
  modelHeight: number;
  updateAppearance: (appearance: TinAppearance, maxAnisotropy: number) => void;
  dispose: () => void;
}

function createFlutedBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle vertical embossing flutes along lower and upper tin bands
    const fluteCount = 48;
    const fluteWidth = canvas.width / fluteCount;
    for (let i = 0; i < fluteCount; i++) {
      const x = i * fluteWidth;
      const grad = ctx.createLinearGradient(x, 0, x + fluteWidth, 0);
      grad.addColorStop(0, '#5a5a5a');
      grad.addColorStop(0.5, '#c4c4c4');
      grad.addColorStop(1, '#5a5a5a');
      ctx.fillStyle = grad;
      ctx.fillRect(x, 12, fluteWidth * 0.84, 52);
      ctx.fillRect(x, 190, fluteWidth * 0.84, 52);
    }

    // Fine brushed metal horizontal micro-grain
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < canvas.height; y += 3) {
      ctx.fillRect(0, y, canvas.width, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function createCookieSurfaceTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (aCtx && bCtx) {
    // Rich golden-amber baked dough base (warm caramelized Danish butter hue)
    const grad = aCtx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#DF9F45');
    grad.addColorStop(0.5, '#C9802B');
    grad.addColorStop(1, '#AE651B');
    aCtx.fillStyle = grad;
    aCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#7e7e7e';
    bCtx.fillRect(0, 0, size, size);

    // Deterministic baked pores and coarse sugar crystals
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Toasted crumb speckles
    for (let i = 0; i < 720; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.8 + rand() * 2.2;
      aCtx.fillStyle =
        rand() > 0.38 ? 'rgba(130, 62, 12, 0.35)' : 'rgba(247, 204, 122, 0.32)';
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      bCtx.fillStyle = rand() > 0.5 ? '#525252' : '#9e9e9e';
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Coarse pearl sugar crystals
    for (let i = 0; i < 160; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const s = 1.2 + rand() * 2.1;
      aCtx.fillStyle = 'rgba(255, 250, 236, 0.88)';
      aCtx.fillRect(x, y, s, s);
      bCtx.fillStyle = '#efefef';
      bCtx.fillRect(x, y, s, s);
    }
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;

  return { albedo, bump };
}

function drawLabelCanvas(
  canvas: HTMLCanvasElement,
  appearance: TinAppearance
): void {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { brandName, subtitle, size, theme } = appearance;
  const safeBrand = brandName.trim() || 'Butterly';
  const safeSub = subtitle.trim() || 'Danish Butter Cookies';

  // Warm cream parchment gradient background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#F7F2E7');
  bg.addColorStop(0.5, '#F2EBDC');
  bg.addColorStop(1, '#E8DFCC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fiber grain
  ctx.fillStyle = 'rgba(130, 108, 76, 0.035)';
  for (let y = 0; y < h; y += 4) {
    ctx.fillRect(0, y, w, 1);
  }

  // Gold filigree top & bottom border pinlines
  ctx.fillStyle = theme.goldTrim;
  ctx.fillRect(0, 14, w, 8);
  ctx.fillRect(0, 28, w, 3);
  ctx.fillRect(0, h - 22, w, 8);
  ctx.fillRect(0, h - 31, w, 3);

  // Cylinder wall physical ratio is (2 * PI * 1.092) / 0.42 = 16.33 vs canvas 2048/420 = 4.88.
  // Compensate X scale (~0.305) so Kaushan Script & crest circles render completely unstretched!
  const cylAspectComp = (w / h) / ((2 * Math.PI * 1.092) / 0.42);

  // Draw two symmetrical front/back brand panels around 360 deg
  const centers = [w * 0.25, w * 0.75];
  const fontSize = safeBrand.length > 11 ? 148 : safeBrand.length > 8 ? 172 : 196;

  for (const cx of centers) {
    ctx.save();
    ctx.translate(cx, h * 0.44);
    ctx.scale(cylAspectComp, 1);
    ctx.rotate(-0.045);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Subtle cream deboss shadow
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = `400 ${fontSize}px "Kaushan Script", Georgia, serif`;
    ctx.fillText(safeBrand, 3, 4);

    // Primary label wordmark
    ctx.fillStyle = theme.labelText;
    ctx.fillText(safeBrand, 0, 0);

    // Classic Butterly tapered swash beneath the wordmark
    ctx.fillStyle = theme.labelText;
    ctx.beginPath();
    ctx.moveTo(-260, 88);
    ctx.bezierCurveTo(-90, 52, 110, 48, 275, 58);
    ctx.bezierCurveTo(110, 62, -85, 74, -245, 102);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Subtitle & weight line beneath swash
    ctx.save();
    ctx.translate(cx, h - 62);
    ctx.scale(cylAspectComp, 1);
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.labelText;
    ctx.globalAlpha = 0.85;
    ctx.font = '700 32px "DM Sans", system-ui, sans-serif';
    ctx.fillText(
      `${safeSub.toUpperCase()}  ·  NET WT ${size.toUpperCase()}`,
      0,
      0
    );
    ctx.restore();
  }

  // Ornamental gold crest medallions on the sides between panels (compensated to true circles)
  const sideCenters = [0, w * 0.5, w];
  for (const sx of sideCenters) {
    ctx.save();
    ctx.translate(sx, h * 0.5);
    ctx.scale(cylAspectComp, 1);
    ctx.strokeStyle = theme.goldTrim;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = theme.labelText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 30px "DM Sans", system-ui, sans-serif';
    ctx.fillText(size.toUpperCase(), 0, -10);
    ctx.font = '700 17px "DM Sans", system-ui, sans-serif';
    ctx.fillText('SMALL BATCH', 0, 20);
    ctx.restore();
  }
}

function drawLidMedallionCanvas(
  canvas: HTMLCanvasElement,
  appearance: TinAppearance
): void {
  const s = canvas.width;
  const c = s / 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { brandName, subtitle, theme } = appearance;
  const safeBrand = brandName.trim() || 'Butterly';
  const safeSub = subtitle.trim() || 'Danish Butter Cookies';

  // Cobalt / theme metallic base
  const rad = ctx.createRadialGradient(c * 0.85, c * 0.85, s * 0.05, c, c, c);
  rad.addColorStop(0, theme.tinPaint);
  rad.addColorStop(0.75, theme.tinPaint);
  rad.addColorStop(1, theme.tinPaintDark);
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, s, s);

  // Outer concentric embossed gold rings
  ctx.strokeStyle = theme.goldTrim;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.88, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.81, 0, Math.PI * 2);
  ctx.stroke();

  // Cream central cameo medallion
  ctx.fillStyle = '#F3ECE0';
  ctx.beginPath();
  ctx.arc(c, c, c * 0.56, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = theme.goldTrim;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.56, 0, Math.PI * 2);
  ctx.stroke();

  // Wordmark inside medallion
  const fontSize = safeBrand.length > 10 ? 74 : 92;
  ctx.save();
  ctx.translate(c, c - 8);
  ctx.rotate(-0.06);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = theme.labelText;
  ctx.font = `400 ${fontSize}px "Kaushan Script", Georgia, serif`;
  ctx.fillText(safeBrand, 0, 0);
  ctx.restore();

  ctx.fillStyle = theme.labelText;
  ctx.globalAlpha = 0.78;
  ctx.textAlign = 'center';
  ctx.font = '700 20px "DM Sans", system-ui, sans-serif';
  ctx.fillText(safeSub.toUpperCase(), c, c + 64);
}

function createSwirlCookieGeometry(): THREE.BufferGeometry {
  const geo = new THREE.TorusGeometry(0.24, 0.088, 16, 44);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(y, x);
    const radial = Math.hypot(x, y);
    // Piped rosette fluting waves
    const flute = Math.sin(angle * 12 + z * 9) * 0.014;
    const scale = (radial + flute) / Math.max(radial, 0.0001);
    pos.setXYZ(i, x * scale, y * scale, z * 0.74 + Math.cos(angle * 12) * 0.01);
  }
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createPretzelCookieGeometry(): THREE.BufferGeometry {
  // Authentic crossed-knot Danish butter pretzel cookie (classic curved heart + crossed inner arms)
  const controlPoints = [
    new THREE.Vector3(0.0, 0.015, 0.24),
    new THREE.Vector3(-0.18, 0.008, 0.2),
    new THREE.Vector3(-0.27, 0.0, 0.04),
    new THREE.Vector3(-0.22, -0.008, -0.15),
    new THREE.Vector3(-0.07, 0.016, -0.19),
    new THREE.Vector3(0.06, 0.022, -0.03),
    new THREE.Vector3(0.16, 0.012, 0.12),
    new THREE.Vector3(0.24, 0.0, 0.06),
    new THREE.Vector3(0.26, -0.006, -0.1),
    new THREE.Vector3(0.14, -0.008, -0.2),
    new THREE.Vector3(-0.02, -0.014, -0.06),
    new THREE.Vector3(-0.14, -0.01, 0.11),
    new THREE.Vector3(-0.08, 0.004, 0.22),
  ];
  const curve = new THREE.CatmullRomCurve3(controlPoints, true, 'centripetal', 0.5);
  const geo = new THREE.TubeGeometry(curve, 72, 0.046, 12, true);
  geo.scale(1.05, 0.68, 1.05);
  geo.computeVertexNormals();
  return geo;
}

function createRidgedRoundCookieGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.24, 0.25, 0.09, 36, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const angle = Math.atan2(z, x);
    if (r > 0.05) {
      const scallop = 1 + Math.sin(angle * 16) * 0.045;
      const topRidge = y > 0.01 ? Math.sin(angle * 16) * 0.01 : 0;
      const dimple = y > 0.01 && r < 0.09 ? -0.022 : 0;
      pos.setXYZ(i, x * scallop, y + topRidge + dimple, z * scallop);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildProceduralTinRig(
  initialAppearance: TinAppearance,
  maxAnisotropy: number
): ProceduralTinRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();

  // Shared procedural textures
  const fluteBump = track(createFlutedBumpTexture());
  fluteBump.anisotropy = maxAnisotropy;

  const cookieTex = createCookieSurfaceTextures();
  track(cookieTex.albedo);
  track(cookieTex.bump);
  cookieTex.albedo.anisotropy = maxAnisotropy;

  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 2048;
  labelCanvas.height = 420;
  drawLabelCanvas(labelCanvas, initialAppearance);
  const labelTexture = track(new THREE.CanvasTexture(labelCanvas));
  labelTexture.colorSpace = THREE.SRGBColorSpace;
  labelTexture.anisotropy = maxAnisotropy;

  const lidCanvas = document.createElement('canvas');
  lidCanvas.width = 1024;
  lidCanvas.height = 1024;
  drawLidMedallionCanvas(lidCanvas, initialAppearance);
  const lidTexture = track(new THREE.CanvasTexture(lidCanvas));
  lidTexture.colorSpace = THREE.SRGBColorSpace;
  lidTexture.anisotropy = maxAnisotropy;

  // PBR Materials
  const tinEnamelMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialAppearance.theme.tinPaint),
      metalness: 0.52,
      roughness: 0.28,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
      bumpMap: fluteBump,
      bumpScale: 0.018,
      envMapIntensity: 1.25,
    })
  );

  const goldTrimMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialAppearance.theme.goldTrim),
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.35,
    })
  );

  const innerTinMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#CFD6E2'),
      metalness: 0.78,
      roughness: 0.3,
      side: THREE.DoubleSide,
      envMapIntensity: 1.15,
    })
  );

  const labelMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: labelTexture,
      roughness: 0.52,
      metalness: 0.04,
      envMapIntensity: 0.95,
    })
  );

  const lidTopMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: lidTexture,
      metalness: 0.45,
      roughness: 0.28,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.2,
    })
  );

  const cookieMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F2C574'),
      map: cookieTex.albedo,
      bumpMap: cookieTex.bump,
      bumpScale: 0.028,
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.45,
    })
  );

  const cookieToastedMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DDA04B'),
      map: cookieTex.albedo,
      bumpMap: cookieTex.bump,
      bumpScale: 0.032,
      roughness: 0.74,
      metalness: 0.02,
      envMapIntensity: 0.48,
    })
  );

  const linerMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F3E8D2'),
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );

  // 1. Main Sculpted Tin Drum (LatheGeometry with rolled foot and lip)
  const drumProfile = [
    new THREE.Vector2(0.0, -0.4),
    new THREE.Vector2(0.98, -0.4),
    new THREE.Vector2(1.06, -0.37),
    new THREE.Vector2(1.09, -0.32),
    new THREE.Vector2(1.08, -0.26),
    new THREE.Vector2(1.08, 0.3),
    new THREE.Vector2(1.095, 0.35),
    new THREE.Vector2(1.065, 0.39),
    new THREE.Vector2(1.02, 0.385),
  ];
  const drumGeo = track(new THREE.LatheGeometry(drumProfile, 56));
  const drumMesh = new THREE.Mesh(drumGeo, tinEnamelMat);
  root.add(drumMesh);

  // 2. Underside brushed tin base plate (visible when tilted in Section 4)
  const basePlateGeo = track(new THREE.CircleGeometry(1.01, 48));
  basePlateGeo.rotateX(Math.PI / 2);
  const basePlateMesh = new THREE.Mesh(basePlateGeo, innerTinMat);
  basePlateMesh.position.y = -0.402;
  root.add(basePlateMesh);

  // 3. Three Brushed Gold Trim Rings (foot bead, lower band collar, top rim lip)
  const bottomRingGeo = track(new THREE.TorusGeometry(1.085, 0.024, 14, 60));
  bottomRingGeo.rotateX(Math.PI / 2);
  const bottomRing = new THREE.Mesh(bottomRingGeo, goldTrimMat);
  bottomRing.position.y = -0.325;
  root.add(bottomRing);

  const midRingGeo = track(new THREE.TorusGeometry(1.092, 0.015, 12, 60));
  midRingGeo.rotateX(Math.PI / 2);
  const midRing = new THREE.Mesh(midRingGeo, goldTrimMat);
  midRing.position.y = -0.19;
  root.add(midRing);

  const topRingGeo = track(new THREE.TorusGeometry(1.088, 0.025, 14, 60));
  topRingGeo.rotateX(Math.PI / 2);
  const topRing = new THREE.Mesh(topRingGeo, goldTrimMat);
  topRing.position.y = 0.365;
  root.add(topRing);

  // 4. Curved Cream Embossed Label Band
  const labelBandGeo = track(
    new THREE.CylinderGeometry(1.092, 1.092, 0.42, 64, 1, true)
  );
  const labelBand = new THREE.Mesh(labelBandGeo, labelMat);
  labelBand.position.y = 0.03;
  root.add(labelBand);

  // 5. Inner Brushed Steel Cavity & Paper Liner Cup
  const innerWallGeo = track(
    new THREE.CylinderGeometry(1.02, 1.0, 0.72, 48, 1, true)
  );
  const innerWall = new THREE.Mesh(innerWallGeo, innerTinMat);
  innerWall.position.y = 0.01;
  root.add(innerWall);

  const innerFloorGeo = track(new THREE.CircleGeometry(1.0, 40));
  innerFloorGeo.rotateX(-Math.PI / 2);
  const innerFloor = new THREE.Mesh(innerFloorGeo, linerMat);
  innerFloor.position.y = -0.08;
  root.add(innerFloor);

  // Crinkled cream paper cup edges rising inside cavity
  const linerWallGeo = track(
    new THREE.CylinderGeometry(0.99, 0.94, 0.36, 48, 1, true)
  );
  const lPos = linerWallGeo.attributes.position;
  for (let i = 0; i < lPos.count; i++) {
    const x = lPos.getX(i);
    const y = lPos.getY(i);
    const z = lPos.getZ(i);
    const ang = Math.atan2(z, x);
    const crimp = 1 + Math.sin(ang * 32) * 0.016;
    lPos.setXYZ(i, x * crimp, y, z * crimp);
  }
  linerWallGeo.computeVertexNormals();
  const linerWall = new THREE.Mesh(linerWallGeo, linerMat);
  linerWall.position.y = 0.16;
  root.add(linerWall);

  // 6. Sculpted Pile of Golden Butter Cookies Inside Tin
  const swirlGeo = track(createSwirlCookieGeometry());
  const pretzelGeo = track(createPretzelCookieGeometry());
  const ridgedGeo = track(createRidgedRoundCookieGeometry());

  const cookiePlacements: Array<{
    geo: THREE.BufferGeometry;
    mat: THREE.Material;
    pos: [number, number, number];
    rot: [number, number, number];
    scale: number;
  }> = [
    // Lower nestled base layer
    { geo: ridgedGeo, mat: cookieMat, pos: [-0.46, 0.16, 0.25], rot: [0.15, 0.4, -0.1], scale: 1.08 },
    { geo: swirlGeo, mat: cookieToastedMat, pos: [0.46, 0.17, 0.22], rot: [-0.1, 1.1, 0.14], scale: 1.06 },
    { geo: ridgedGeo, mat: cookieMat, pos: [0.02, 0.15, -0.46], rot: [0.22, 0.9, 0.05], scale: 1.08 },
    { geo: pretzelGeo, mat: cookieToastedMat, pos: [-0.42, 0.18, -0.3], rot: [0.1, -0.5, 0.2], scale: 1.12 },
    { geo: swirlGeo, mat: cookieMat, pos: [0.44, 0.19, -0.32], rot: [-0.18, 2.2, -0.12], scale: 1.04 },
    // Upper abundant golden crown peeking over the rim
    { geo: swirlGeo, mat: cookieMat, pos: [-0.36, 0.34, 0.36], rot: [0.26, 0.3, -0.22], scale: 1.1 },
    { geo: pretzelGeo, mat: cookieToastedMat, pos: [0.36, 0.37, 0.34], rot: [0.32, -0.45, 0.28], scale: 1.18 },
    { geo: swirlGeo, mat: cookieToastedMat, pos: [0.0, 0.42, 0.02], rot: [0.14, 1.4, -0.18], scale: 1.14 },
    { geo: ridgedGeo, mat: cookieMat, pos: [-0.48, 0.32, -0.08], rot: [0.18, 0.7, 0.32], scale: 1.04 },
    { geo: pretzelGeo, mat: cookieMat, pos: [0.04, 0.35, -0.36], rot: [-0.28, 0.6, 0.14], scale: 1.15 },
    { geo: swirlGeo, mat: cookieMat, pos: [0.46, 0.33, -0.1], rot: [0.15, -1.2, -0.26], scale: 1.05 },
  ];

  for (const item of cookiePlacements) {
    const cookieMesh = new THREE.Mesh(item.geo, item.mat);
    cookieMesh.position.set(...item.pos);
    cookieMesh.rotation.set(...item.rot);
    cookieMesh.scale.setScalar(item.scale);
    root.add(cookieMesh);
  }

  // 7. Floating Open Lid Assembly
  const lidGroup = new THREE.Group();
  const lidSkirtGeo = track(
    new THREE.CylinderGeometry(1.115, 1.125, 0.13, 56, 1, true)
  );
  const lidSkirt = new THREE.Mesh(lidSkirtGeo, tinEnamelMat);
  lidGroup.add(lidSkirt);

  const lidTopCapGeo = track(new THREE.CircleGeometry(1.115, 56));
  lidTopCapGeo.rotateX(-Math.PI / 2);
  const lidTopCap = new THREE.Mesh(lidTopCapGeo, lidTopMat);
  lidTopCap.position.y = 0.066;
  lidGroup.add(lidTopCap);

  const lidUndersideGeo = track(new THREE.CircleGeometry(1.1, 48));
  lidUndersideGeo.rotateX(Math.PI / 2);
  const lidUnderside = new THREE.Mesh(lidUndersideGeo, innerTinMat);
  lidUnderside.position.y = 0.045;
  lidGroup.add(lidUnderside);

  const lidGoldOuterGeo = track(new THREE.TorusGeometry(1.12, 0.022, 12, 60));
  lidGoldOuterGeo.rotateX(Math.PI / 2);
  const lidGoldOuter = new THREE.Mesh(lidGoldOuterGeo, goldTrimMat);
  lidGoldOuter.position.y = 0.062;
  lidGroup.add(lidGoldOuter);

  const lidGoldInnerGeo = track(new THREE.TorusGeometry(0.65, 0.014, 10, 48));
  lidGoldInnerGeo.rotateX(Math.PI / 2);
  const lidGoldInner = new THREE.Mesh(lidGoldInnerGeo, goldTrimMat);
  lidGoldInner.position.y = 0.074;
  lidGroup.add(lidGoldInner);

  // Start in floating open hero pose
  lidGroup.position.set(0.18, 0.86, -0.34);
  lidGroup.rotation.set(-0.36, 0.12, -0.18);
  root.add(lidGroup);

  // 8. Four Floating Hero Cookies (rendered in 3D with zero opaque cutout box!)
  const floatingSpecs: Array<{
    geo: THREE.BufferGeometry;
    mat: THREE.Material;
    pos: [number, number, number];
    rot: [number, number, number];
    scale: number;
    phase: number;
    speed: number;
  }> = [
    // c1: upper-left Danish swirl
    {
      geo: swirlGeo,
      mat: cookieMat,
      pos: [-2.25, 1.38, 0.45],
      rot: [1.18, 0.35, -0.25],
      scale: 1.55,
      phase: 0.0,
      speed: 1.05,
    },
    // c2: upper-right Sugared pretzel
    {
      geo: pretzelGeo,
      mat: cookieToastedMat,
      pos: [2.25, 1.06, 0.35],
      rot: [1.32, -0.4, 0.35],
      scale: 1.7,
      phase: 1.6,
      speed: 0.92,
    },
    // c3: mid-right Ridged round
    {
      geo: ridgedGeo,
      mat: cookieMat,
      pos: [2.42, 0.04, 0.55],
      rot: [1.12, 0.25, -0.18],
      scale: 1.35,
      phase: 3.1,
      speed: 1.15,
    },
    // c4: lower-left Sugared pretzel
    {
      geo: pretzelGeo,
      mat: cookieMat,
      pos: [-2.35, -0.58, 0.4],
      rot: [1.26, 0.45, -0.52],
      scale: 1.58,
      phase: 4.5,
      speed: 0.98,
    },
  ];

  const floatingCookies = floatingSpecs.map((spec) => {
    const mesh = new THREE.Mesh(spec.geo, spec.mat);
    mesh.position.set(...spec.pos);
    mesh.rotation.set(...spec.rot);
    mesh.scale.setScalar(spec.scale);
    return {
      mesh,
      basePos: new THREE.Vector3(...spec.pos),
      baseRot: new THREE.Euler(...spec.rot),
      phase: spec.phase,
      speed: spec.speed,
      baseScale: spec.scale,
    };
  });

  const modelHeight = 2.08;

  const updateAppearance = (
    appearance: TinAppearance,
    anisotropy: number
  ) => {
    tinEnamelMat.color.set(appearance.theme.tinPaint);
    goldTrimMat.color.set(appearance.theme.goldTrim);

    drawLabelCanvas(labelCanvas, appearance);
    labelTexture.anisotropy = anisotropy;
    labelTexture.needsUpdate = true;

    drawLidMedallionCanvas(lidCanvas, appearance);
    lidTexture.anisotropy = anisotropy;
    lidTexture.needsUpdate = true;
  };

  const dispose = () => {
    for (const d of disposables) {
      d.dispose();
    }
  };

  return {
    root,
    lidGroup,
    floatingCookies,
    modelHeight,
    updateAppearance,
    dispose,
  };
}
