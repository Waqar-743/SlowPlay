import {
  PACKSHOT_SPACE_HEIGHT,
  PACKSHOT_SPACE_WIDTH,
  REF_CROP_HEIGHT,
  type RectBox,
} from './tarrow-data';

export type LayoutMode = 'wide' | 'short' | 'stacked';

export interface SlotSpec {
  x: number;
  footRise: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export interface LookVisualState {
  x: number;
  footRise: number;
  scale: number;
  opacity: number;
  blur: number;
  zIndex: number;
}

export interface StageGeometry {
  mode: LayoutMode;
  width: number;
  height: number;
  floor: number;
  S: number;
  slots: SlotSpec[];
}

export interface TimedMoveConfig {
  startTime: number;
  k: number;
  oldFront: number;
  newFront: number;
  starts: Array<{
    x: number;
    footRise: number;
    scale: number;
    opacity: number;
  }>;
  oldSlots: number[];
  newSlots: number[];
}

export interface PackshotFit {
  width: number;
  height: number;
  bgWidth: number;
  bgHeight: number;
  bgX: number;
  bgY: number;
}

export interface SlotButtonBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const SLOT_X_WIDE = [0.818, 0.586, 0.368, 0.18, 0.027, -0.13] as const;
export const SLOT_X_STACKED = [0.8, 0.555, 0.363, 0.205, 0.068, -0.13] as const;
export const SLOT_FOOT_RISE = [0, 0.061, 0.095, 0.11, 0.142, 0.16] as const;
export const SLOT_SCALE = [1, 0.8, 0.64, 0.55, 0.436, 0.38] as const;
export const SLOT_OPACITY = [1, 1, 0.97, 0.82, 0.5, 0] as const;
export const SLOT_Z = [10, 9, 8, 7, 6, 5] as const;

export const TIMED_GLIDE_DELAY = 33;
export const TIMED_GLIDE_DURATION = 780;
export const TIMED_SETTLE_DELAY = 800;
export const TIMED_SETTLE_DURATION = 230;
export const TIMED_TOTAL_DURATION = 1030;
export const SECOND_SETTLE_FACTOR = 1.065;
export const SPRING_OMEGA = 8.5;

export function mod6(n: number): number {
  return ((n % 6) + 6) % 6;
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export function getLayoutMode(vw: number, vh: number): LayoutMode {
  if (vw <= 540 || vw * 100 <= vh * 115) {
    return 'stacked';
  }
  if (vh <= 500 && vw >= 541 && vw * 100 >= vh * 115) {
    return 'short';
  }
  return 'wide';
}

export function getSlotsForMode(mode: LayoutMode): SlotSpec[] {
  const xs = mode === 'stacked' ? SLOT_X_STACKED : SLOT_X_WIDE;
  return xs.map((x, idx) => ({
    x,
    footRise: SLOT_FOOT_RISE[idx],
    scale: SLOT_SCALE[idx],
    opacity: SLOT_OPACITY[idx],
    zIndex: SLOT_Z[idx],
  }));
}

export function computeStageGeometry(params: {
  mode: LayoutMode;
  stageWidth: number;
  stageHeight: number;
  titleBottom: number;
  introRight: number;
  pillHeight?: number;
}): StageGeometry {
  const { mode, stageWidth: W, stageHeight: H, titleBottom, introRight } = params;
  const pillH = params.pillHeight && params.pillHeight > 0 ? params.pillHeight : 22;
  const slots = getSlotsForMode(mode);

  let floor: number;
  let S: number;

  if (mode === 'wide') {
    S = Math.min(H * 0.658, W * 0.54);
    floor = H * 0.838 - 0.3 * (H * 0.658 - S);
  } else if (mode === 'short') {
    floor = H - 18;
    S = Math.min((floor - 76) / 1.035, W * 0.56);
  } else {
    floor = H - Math.max(14, H * 0.045);
    S = Math.min((floor - titleBottom - 28) / 1.015, W * 0.68);
  }

  if (mode === 'wide' || mode === 'short') {
    for (let s = 1; s <= 4; s++) {
      const slot = slots[s];
      if (slot.x * W - S * slot.scale * 0.22 <= introRight) {
        const limit =
          (floor - titleBottom - 8 - pillH) / (slot.scale * 1.09 + slot.footRise);
        if (limit < S) {
          S = limit;
        }
      }
    }
  }

  S = Math.max(80, S);

  return {
    mode,
    width: W,
    height: H,
    floor,
    S,
    slots,
  };
}

export function computeLookNaturalSize(
  crop: RectBox,
  S: number
): { width: number; height: number } {
  const height = (S * crop.h) / REF_CROP_HEIGHT;
  const width = (height * crop.w) / crop.h;
  return { width, height };
}

export function computeSlotButtonBounds(
  geom: StageGeometry
): SlotButtonBounds[] {
  const { width: W, floor, S, slots } = geom;
  const buttons: SlotButtonBounds[] = [];

  for (let s = 0; s < 5; s++) {
    const rightX =
      s === 0 ? W : ((slots[s - 1].x + slots[s].x) / 2) * W;
    const leftX =
      s === 4 ? 0 : ((slots[s].x + slots[s + 1].x) / 2) * W;
    const bottomY = floor - slots[s].footRise * S + 8;
    const topY = Math.max(52, bottomY - slots[s].scale * S * 1.16 - 8);
    buttons.push({
      left: Math.max(0, leftX),
      top: topY,
      width: Math.max(24, rightX - Math.max(0, leftX)),
      height: Math.max(24, bottomY - topY),
    });
  }
  return buttons;
}

export function fitPackshot(
  box: RectBox,
  areaWidth: number,
  areaHeight: number
): PackshotFit {
  const ex = box.x - 0.045 * box.w;
  const ey = box.y - 0.035 * box.h;
  const ew = box.w * 1.09;
  const eh = box.h * 1.07;

  const k = Math.min(
    (areaWidth * 0.8) / Math.max(box.w, 470),
    (areaHeight * 0.8) / Math.max(box.h, 540)
  );

  return {
    width: ew * k,
    height: eh * k,
    bgWidth: PACKSHOT_SPACE_WIDTH * k,
    bgHeight: PACKSHOT_SPACE_HEIGHT * k,
    bgX: -ex * k,
    bgY: -ey * k,
  };
}

/**
 * Numerically solve cubic-bezier(x1, y1, x2, y2) for y(x) via 22 bisection steps.
 */
export function solveCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x: number
): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  let lo = 0;
  let hi = 1;
  let t = x;

  for (let i = 0; i < 22; i++) {
    t = 0.5 * (lo + hi);
    const inv = 1 - t;
    const bx = 3 * inv * inv * t * x1 + 3 * inv * t * t * x2 + t * t * t;
    if (bx < x) {
      lo = t;
    } else {
      hi = t;
    }
  }

  const inv = 1 - t;
  return 3 * inv * inv * t * y1 + 3 * inv * t * t * y2 + t * t * t;
}

export function glideEase(u: number): number {
  return solveCubicBezier(0.75, 0, 0.3, 0.95, clamp(u, 0, 1));
}

export function getGlideProgressAndSlope(elapsedMs: number): {
  progress: number;
  slopePerSec: number;
} {
  const u = clamp((elapsedMs - TIMED_GLIDE_DELAY) / TIMED_GLIDE_DURATION, 0, 1);
  const progress = glideEase(u);

  const uPlus = clamp(
    (elapsedMs + 8 - TIMED_GLIDE_DELAY) / TIMED_GLIDE_DURATION,
    0,
    1
  );
  const uMinus = clamp(
    (elapsedMs - 8 - TIMED_GLIDE_DELAY) / TIMED_GLIDE_DURATION,
    0,
    1
  );
  const slopePerSec = (glideEase(uPlus) - glideEase(uMinus)) / 0.016;
  return { progress, slopePerSec };
}

export function evaluateRestingState(
  frontIndex: number,
  slots: SlotSpec[]
): LookVisualState[] {
  const states: LookVisualState[] = [];
  for (let i = 0; i < 6; i++) {
    const s = mod6(i - frontIndex);
    const slot = slots[s];
    states.push({
      x: slot.x,
      footRise: slot.footRise,
      scale: slot.scale,
      opacity: slot.opacity,
      blur: 0,
      zIndex: slot.zIndex,
    });
  }
  return states;
}

export function evaluateTimedMove(
  move: TimedMoveConfig,
  elapsedMs: number,
  slots: SlotSpec[]
): { states: LookVisualState[]; done: boolean } {
  if (elapsedMs >= TIMED_TOTAL_DURATION) {
    return {
      states: evaluateRestingState(move.newFront, slots),
      done: true,
    };
  }

  const uGlide = clamp(
    (elapsedMs - TIMED_GLIDE_DELAY) / TIMED_GLIDE_DURATION,
    0,
    1
  );
  const eGlide = glideEase(uGlide);

  const uSettle = clamp(
    (elapsedMs - TIMED_SETTLE_DELAY) / TIMED_SETTLE_DURATION,
    0,
    1
  );
  const eSettle = smoothstep(uSettle);

  const uPop = clamp(elapsedMs / 75, 0, 1);
  const ePop = 1 - (1 - uPop) * (1 - uPop);

  const ghostActive = elapsedMs > 150 && elapsedMs < 690;
  const gGhost = ghostActive
    ? Math.sin(Math.PI * ((elapsedMs - 150) / (690 - 150)))
    : 0;

  const softActive = elapsedMs > 280 && elapsedMs < 620;
  const gSoft = softActive
    ? Math.sin(Math.PI * ((elapsedMs - 280) / 340))
    : 0;

  const states: LookVisualState[] = [];

  for (let i = 0; i < 6; i++) {
    const start = move.starts[i];
    const oldSlot = move.oldSlots[i];
    const newSlot = move.newSlots[i];
    const target = slots[newSlot];

    const isWrapping = oldSlot < move.k;
    const isPopping = move.k > 1 && oldSlot === move.k;

    const x = lerp(start.x, target.x, eGlide);
    const footRise = lerp(start.footRise, target.footRise, eGlide);

    let scale: number;
    let opacity: number;

    if (isPopping) {
      scale = lerp(start.scale, slots[0].scale, ePop);
      opacity = lerp(start.opacity, slots[0].opacity, ePop);
    } else {
      const glideScaleTarget =
        newSlot === 1 ? target.scale / SECOND_SETTLE_FACTOR : target.scale;
      scale = lerp(start.scale, glideScaleTarget, eGlide);
      if (newSlot === 1) {
        scale += (target.scale - glideScaleTarget) * eSettle;
      }
      opacity = lerp(start.opacity, target.opacity, eGlide);
    }

    let blur = 0;
    if (isWrapping) {
      opacity = opacity * (1 - 0.68 * gGhost);
      blur = 7 * gGhost;
    } else if (!isPopping) {
      blur = 1.8 * gSoft;
    }

    const zIndex = isWrapping ? 1 : 10 - newSlot;

    states.push({ x, footRise, scale, opacity, blur, zIndex });
  }

  return { states, done: false };
}

export function evaluateScrubState(
  P: number,
  speed: number,
  slots: SlotSpec[]
): LookVisualState[] {
  const B = Math.floor(P + 1e-6);
  const q = clamp(P - B, 0, 1);
  const m = Math.sin(Math.PI * q);
  const speedFactor = Math.min(Math.abs(speed) / 2, 1);

  const states: LookVisualState[] = [];

  for (let i = 0; i < 6; i++) {
    const s = mod6(i - B);
    if (q < 0.0001) {
      const slot = slots[s];
      states.push({
        x: slot.x,
        footRise: slot.footRise,
        scale: slot.scale,
        opacity: slot.opacity,
        blur: 0,
        zIndex: slot.zIndex,
      });
    } else {
      const dest = mod6(s - 1);
      const from = slots[s];
      const to = slots[dest];

      const x = lerp(from.x, to.x, q);
      const footRise = lerp(from.footRise, to.footRise, q);
      const scale = lerp(from.scale, to.scale, q);
      let opacity = lerp(from.opacity, to.opacity, q);
      let blur: number;
      let zIndex: number;

      if (s === 0) {
        const g = Math.pow(m, 0.7);
        opacity = opacity * (1 - 0.68 * g);
        blur = 7 * g;
        zIndex = 1;
      } else {
        blur = 1.8 * m * speedFactor;
        zIndex = 10 - dest;
      }

      states.push({ x, footRise, scale, opacity, blur, zIndex });
    }
  }

  return states;
}

export function stepSpring(
  P: number,
  velocity: number,
  target: number,
  dtSec: number
): { P: number; velocity: number } {
  const dt = Math.min(Math.max(dtSec, 0), 0.25);
  const o = P - target;
  const c = velocity + SPRING_OMEGA * o;
  const e = Math.exp(-SPRING_OMEGA * dt);
  return {
    P: target + (o + c * dt) * e,
    velocity: (velocity - SPRING_OMEGA * c * dt) * e,
  };
}

export function snapWheelTarget(target: number, direction: number): number {
  const snapped =
    direction > 0 ? Math.ceil(target - 0.08) : Math.floor(target + 0.08);
  return snapped === 0 ? 0 : snapped;
}

export function computeDragRelease(params: {
  P: number;
  dragStartP: number;
  velocity: number;
}): { target: number; velocity: number } {
  const { P, dragStartP } = params;
  let { velocity } = params;

  const dragged = P - dragStartP;
  const allowance = Math.min(2, 0.2 + Math.abs(dragged));
  const projected = clamp(velocity * 0.18, -allowance, allowance);
  let target = Math.round(P + projected);

  const startLook = Math.round(dragStartP);
  if (
    target === startLook &&
    Math.abs(dragged) > 0.22 &&
    velocity * dragged >= 0
  ) {
    target += Math.sign(dragged);
  }

  const dist = target - P;
  if (velocity * dist > 0) {
    const maxV = SPRING_OMEGA * Math.abs(dist);
    velocity = Math.sign(velocity) * Math.min(Math.abs(velocity), maxV);
  } else {
    velocity = 0;
  }

  return { target, velocity };
}
