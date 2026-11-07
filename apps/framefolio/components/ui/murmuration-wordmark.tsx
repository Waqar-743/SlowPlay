"use client"

import * as React from "react"

export interface MurmurationPalette {
  skyTop: string
  skyLow: string
  sun: string
  ink: string
}

export type MurmurationPreset = "dusk" | "dawn" | "paper" | "night"

export interface MurmurationWordmarkProps {
  word?: string
  birds?: number
  preset?: MurmurationPreset
  palette?: Partial<MurmurationPalette>
  flyFor?: number
  holdFor?: number
  reeds?: boolean
  interactive?: boolean
  /** Freeze the current flock and cycle clock. Resuming does not restart it. */
  paused?: boolean
  fontFamily?: string
  children?: React.ReactNode
  height?: string
  className?: string
}

const PRESETS: Record<MurmurationPreset, MurmurationPalette> = {
  dusk: { skyTop: "#36291f", skyLow: "#bf8155", sun: "#ecc590", ink: "#211f1b" },
  dawn: { skyTop: "#d8c5aa", skyLow: "#f3e4cd", sun: "#f3efe7", ink: "#30271f" },
  paper: { skyTop: "#f3efe7", skyLow: "#ddcbb2", sun: "#f3efe7", ink: "#211f1b" },
  night: { skyTop: "#191815", skyLow: "#4a3426", sun: "#a96337", ink: "#f0e9de" },
}

const SANS_STACK = '"DM Sans", Arial, system-ui, sans-serif'

/** Small seeded PRNG (mulberry32). */
export function mmwRandom(seed: number) {
  let a = (seed >>> 0) || 1
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Divergence-free travelling-wave current. */
export function mmwCurl(x: number, y: number, t: number) {
  const a = 1.7 * x + t
  const b = 1.3 * y - 0.6 * t
  const c = 2.9 * y + 1.1 * x - 0.8 * t
  const d = 4.3 * x - 3.7 * y + 1.3 * t
  const dpdx = 1.7 * Math.cos(a) * Math.cos(b) + 0.6 * 1.1 * Math.cos(c) - 0.35 * 4.3 * Math.sin(d)
  const dpdy = -1.3 * Math.sin(a) * Math.sin(b) + 0.6 * 2.9 * Math.cos(c) + 0.35 * 3.7 * Math.sin(d)
  return [dpdy, -dpdx]
}

export function mmwCentre(t: number) {
  return [0.42 * Math.sin(t * 0.21) + 0.12 * Math.sin(t * 0.53 + 1), 0.16 * Math.sin(t * 0.33 + 2) - 0.08]
}

export function mmwEase(k: number) {
  const x = k < 0 ? 0 : k > 1 ? 1 : k
  return x * x * (3 - 2 * x)
}

/** Deterministic, evenly distributed pairing between birds and word points. */
export function mmwAssign(birds: number, points: number, seed: number) {
  const out = new Int32Array(birds)
  if (points <= 0) return out.fill(-1)
  const order = new Int32Array(points)
  for (let i = 0; i < points; i++) order[i] = i
  const rand = mmwRandom(seed)
  for (let i = points - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = order[i]
    order[i] = order[j]
    order[j] = tmp
  }
  for (let i = 0; i < birds; i++) out[i] = order[i % points]
  return out
}

/** A colour at an alpha, for #rgb / #rrggbb. */
export function mmwAlpha(hex: string, alpha: number) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return hex
  const h = m[1].length === 3 ? m[1].split("").map(c => c + c).join("") : m[1]
  return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + alpha + ")"
}

const MMW_CSS = `
.mmw-root{position:relative;width:100%;overflow:hidden;isolation:isolate;background:var(--mmw-sky);font-family:var(--mmw-font)}
.mmw-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none;opacity:0;pointer-events:none}
.mmw-root[data-ready="true"] canvas{opacity:1}
.mmw-static{position:absolute;inset:0;display:grid;place-items:center;color:var(--mmw-ink);font-size:clamp(34px,9vw,120px);font-weight:700;letter-spacing:-.065em;line-height:1;pointer-events:none}
.mmw-root[data-ready="true"] .mmw-static{visibility:hidden}
.mmw-over{position:relative;z-index:1;height:100%;pointer-events:none}
.mmw-over [data-interactive],.mmw-over a,.mmw-over button,.mmw-over input,.mmw-over select,.mmw-over textarea,.mmw-over label,.mmw-over summary{pointer-events:auto}
.mmw-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`

type Engine = { sync: () => void; palette: () => void }

export default function MurmurationWordmark({
  word = "Framefolio",
  birds = 4800,
  preset = "dusk",
  palette,
  flyFor = 7,
  holdFor = 3.2,
  reeds = true,
  interactive = true,
  paused = false,
  fontFamily = SANS_STACK,
  children,
  height = "420px",
  className = "",
}: MurmurationWordmarkProps) {
  const colors = { ...(PRESETS[preset] || PRESETS.dusk), ...(palette || {}) }
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const engineRef = React.useRef<Engine | null>(null)
  const opts = React.useRef({ flyFor, holdFor, interactive, paused })
  const colorsRef = React.useRef(colors)
  const [ready, setReady] = React.useState(false)
  opts.current = { flyFor, holdFor, interactive, paused }
  colorsRef.current = colors

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    setReady(false)
    let ctx: CanvasRenderingContext2D | null = null
    try { ctx = canvas.getContext("2d") } catch { /* The visible word remains available. */ }
    if (!ctx) return
    const context = ctx
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)")
    let reduced = motionQuery.matches
    let finePointer = pointerQuery.matches
    let pageVisible = !document.hidden
    let visible = false
    let alive = true
    let healthy = true
    let w = 1, h = 1, dpr = 1, n = 0
    let raf = 0, resizeTimer = 0, last = 0, clock = 0, pull = 1
    let forceResample = false
    let sky: HTMLCanvasElement | null = null
    let px = new Float32Array(0), py = new Float32Array(0)
    let vx = new Float32Array(0), vy = new Float32Array(0)
    let depth = new Float32Array(0), phase = new Float32Array(0)
    let faceX = new Float32Array(0), faceY = new Float32Array(0)
    let target = new Int32Array(0), tx = new Float32Array(0), ty = new Float32Array(0)
    let hx = -1e5, hy = -1e5
    const rand = mmwRandom(11)

    function timing() {
      const fly = Number.isFinite(opts.current.flyFor) ? Math.max(1, opts.current.flyFor) : 7
      const hold = Number.isFinite(opts.current.holdFor) ? Math.max(0.5, opts.current.holdFor) : 3.2
      return { fly, hold, cycle: fly + 2.4 + hold + 0.6 }
    }
    function resetPointer() { hx = -1e5; hy = -1e5 }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0 }
    function canAnimate() { return alive && healthy && n > 0 && tx.length > 0 && visible && pageVisible && !reduced && !opts.current.paused }
    function fail() { healthy = false; stop(); if (alive) setReady(false) }

    function makeSky() {
      const c = colorsRef.current
      sky = document.createElement("canvas")
      sky.width = canvas!.width
      sky.height = canvas!.height
      const s = sky.getContext("2d")
      if (!s) throw new Error("Canvas sky unavailable")
      s.setTransform(dpr, 0, 0, dpr, 0, 0)
      const g = s.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, c.skyTop)
      g.addColorStop(0.78, c.skyLow)
      g.addColorStop(1, c.skyLow)
      s.fillStyle = g
      s.fillRect(0, 0, w, h)
      const sun = s.createRadialGradient(w * 0.62, h * 0.86, 0, w * 0.62, h * 0.86, Math.max(w, h) * 0.55)
      sun.addColorStop(0, c.sun)
      sun.addColorStop(0.25, mmwAlpha(c.sun, 0.5))
      sun.addColorStop(1, mmwAlpha(c.sun, 0))
      s.globalAlpha = 0.55
      s.fillStyle = sun
      s.fillRect(0, 0, w, h)
      s.globalAlpha = 1
      const gr = mmwRandom(5)
      // Texture is cached in the sky, never regenerated in the frame loop.
      for (let i = 0; i < (w * h) / 24; i++) {
        s.fillStyle = gr() < 0.5 ? "rgba(243,239,231,0.04)" : "rgba(33,31,27,0.04)"
        s.fillRect(gr() * w, gr() * h, 1, 1)
      }
      if (reeds) {
        s.strokeStyle = c.ink
        s.fillStyle = c.ink
        const base = h - Math.max(6, h * 0.012)
        s.fillRect(0, base, w, h - base)
        for (let x = -10; x < w + 10; x += 2 + gr() * 9) {
          if (gr() < 0.18) x += gr() * 30
          const tall = Math.pow(gr(), 1.6) * Math.max(34, h * 0.13) + 6
          const lean = (gr() - 0.3) * 10
          s.lineWidth = 0.6 + gr() * 1.2
          s.beginPath()
          s.moveTo(x, base + 2)
          s.quadraticCurveTo(x + lean * 0.3, base - tall * 0.6, x + lean, base - tall)
          s.stroke()
          if (gr() < 0.07) {
            s.beginPath()
            s.ellipse(x + lean, base - tall - 4, 1.8, 6, lean * 0.04, 0, Math.PI * 2)
            s.fill()
          }
        }
      }
    }

    function sampleWord() {
      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = h
      const mc = mask.getContext("2d", { willReadFrequently: true })
      if (!mc) throw new Error("Canvas text unavailable")
      mc.font = "700 100px " + fontFamily
      const wordWidth = mc.measureText(word || " ").width || 1
      const size = Math.min((w * 0.82 / wordWidth) * 100, h * 0.51)
      mc.font = "700 " + size + "px " + fontFamily
      mc.textAlign = "center"
      mc.textBaseline = "middle"
      mc.fillText(word || " ", w / 2, h * 0.44)
      const image = mc.getImageData(0, 0, w, h).data
      const step = Math.max(2, Math.round(Math.sqrt(w * h / 110000)))
      const xs: number[] = [], ys: number[] = []
      const sampleRand = mmwRandom(41)
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (image[(y * w + x) * 4 + 3] > 128) {
            xs.push(x + (sampleRand() - 0.5) * step * 0.6)
            ys.push(y + (sampleRand() - 0.5) * step * 0.6)
          }
        }
      }
      tx = new Float32Array(xs)
      ty = new Float32Array(ys)
    }

    function layout(force = false) {
      if (!alive || !healthy) return
      try {
        const rect = root!.getBoundingClientRect()
        if (rect.width < 1 || rect.height < 1) return
        const nextW = Math.max(1, Math.round(rect.width))
        const nextH = Math.max(1, Math.round(rect.height))
        const nextDpr = Math.max(0.5, Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1500000 / (nextW * nextH))))
        if (!force && n && nextW === w && nextH === h && Math.abs(nextDpr - dpr) < 0.01) return
        const oldW = w, oldH = h, oldN = n
        w = nextW; h = nextH; dpr = nextDpr
        canvas!.width = Math.round(w * dpr)
        canvas!.height = Math.round(h * dpr)
        makeSky()
        sampleWord()
        const requested = Number.isFinite(birds) ? Math.max(100, Math.min(9000, Math.round(birds))) : 4800
        const mobile = w <= 640
        const scaled = Math.round(requested * Math.min(1, Math.max(0.2, w * h / (1440 * 420))))
        const nextN = Math.min(mobile ? 900 : 2400, Math.max(Math.min(requested, mobile ? 450 : 750), scaled))
        const nextTarget = mmwAssign(nextN, tx.length, 23)
        if (nextN !== n) {
          const oldPX = px, oldPY = py, oldVX = vx, oldVY = vy
          const oldDepth = depth, oldPhase = phase, oldFaceX = faceX, oldFaceY = faceY
          n = nextN
          px = new Float32Array(n); py = new Float32Array(n)
          vx = new Float32Array(n); vy = new Float32Array(n)
          depth = new Float32Array(n); phase = new Float32Array(n)
          faceX = new Float32Array(n); faceY = new Float32Array(n)
          for (let i = 0; i < n; i++) {
            if (i < oldN) {
              px[i] = oldPX[i] * w / oldW; py[i] = oldPY[i] * h / oldH
              vx[i] = oldVX[i] * w / oldW; vy[i] = oldVY[i] * h / oldH
              depth[i] = oldDepth[i]; phase[i] = oldPhase[i]
              faceX[i] = oldFaceX[i]; faceY[i] = oldFaceY[i]
            } else {
              const ti = nextTarget[i]
              const a = rand() * Math.PI * 2
              const r = Math.sqrt(rand())
              // The first painted view is a readable, fully formed word.
              px[i] = ti >= 0 ? tx[ti] : w * 0.5 + Math.cos(a) * r * w * 0.22
              py[i] = ti >= 0 ? ty[ti] : h * 0.4 + Math.sin(a) * r * h * 0.16
              depth[i] = 0.55 + rand() * 0.45
              phase[i] = rand() * Math.PI * 2
              faceX[i] = Math.cos(a); faceY[i] = Math.sin(a)
            }
          }
        } else {
          for (let i = 0; i < n; i++) {
            px[i] *= w / oldW; py[i] *= h / oldH
            vx[i] *= w / oldW; vy[i] *= h / oldH
          }
        }
        target = nextTarget
        if (!oldN) { clock = timing().fly + 2.4; pull = 1 }
        draw(reduced)
        setReady(tx.length > 0)
        sync()
      } catch { fail() }
    }

    function draw(staticWord = false) {
      if (!healthy || !sky) return
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.globalAlpha = 1
      context.clearRect(0, 0, canvas!.width, canvas!.height)
      context.drawImage(sky, 0, 0)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const currentPull = staticWord ? 1 : pull
      context.lineCap = "round"
      context.lineJoin = "round"
      for (let pass = 0; pass < 2; pass++) {
        context.beginPath()
        for (let i = 0; i < n; i++) {
          const near = depth[i] > 0.78
          if ((pass === 1) !== near) continue
          const ti = target[i]
          const bx = staticWord && ti >= 0 ? tx[ti] : px[i]
          const by = staticWord && ti >= 0 ? ty[ti] : py[i]
          const s = (1.6 + depth[i] * 2.2) * (1 - 0.35 * currentPull)
          const flap = 0.55 + 0.45 * Math.sin(phase[i])
          // Stored heading remains nonzero when velocities settle or motion is reduced.
          const dx = faceX[i], dy = faceY[i]
          const wx = -dx * s, wy = -dy * s
          const nx = -dy * s * flap, ny = dx * s * flap
          context.moveTo(bx + wx + nx, by + wy + ny)
          context.lineTo(bx, by)
          context.lineTo(bx + wx - nx, by + wy - ny)
        }
        context.strokeStyle = colorsRef.current.ink
        context.globalAlpha = pass === 0 ? 0.55 : 0.92
        context.lineWidth = pass === 0 ? 0.9 : 1.25
        context.stroke()
      }
      context.globalAlpha = 1
    }

    function frame(now: number) {
      raf = 0
      if (!canAnimate()) { last = 0; return }
      try {
        const dt = Math.max(0, Math.min(0.04, (now - last) / 1000))
        last = now
        clock += dt
        const { fly, hold, cycle } = timing()
        const tc = clock % cycle
        pull = tc > fly && tc <= fly + 2.4 ? mmwEase((tc - fly) / 2.4)
          : tc > fly + 2.4 && tc <= fly + 2.4 + hold ? 1
          : tc > fly + 2.4 + hold ? 1 - mmwEase((tc - fly - 2.4 - hold) / 0.6) : 0
        const u = Math.min(w, h)
        const centre = mmwCentre(clock)
        const cxp = w / 2 + centre[0] * w * 0.5
        const cyp = h * 0.42 + centre[1] * h
        const t = clock * 0.35
        const free = 1 - pull
        const hawk = opts.current.interactive && finePointer && hx > -1e4
        const hawkR = u * 0.16
        for (let i = 0; i < n; i++) {
          const x = px[i], y = py[i]
          let ax = 0, ay = 0
          if (free > 0.0001) {
            // Same curl field as mmwCurl; inlined here to avoid thousands of arrays per frame.
            const fx = ((x - w / 2) / u) * 2.2 + depth[i] * 0.25
            const fy = ((y - h / 2) / u) * 2.2
            const a = 1.7 * fx + t, b = 1.3 * fy - 0.6 * t
            const c = 2.9 * fy + 1.1 * fx - 0.8 * t, d = 4.3 * fx - 3.7 * fy + 1.3 * t
            const ca = Math.cos(a), cb = Math.cos(b), cc = Math.cos(c), sd = Math.sin(d)
            ax += (-1.3 * Math.sin(a) * Math.sin(b) + 0.6 * 2.9 * cc + 0.35 * 3.7 * sd) * 420 * free
            ay += -(1.7 * ca * cb + 0.6 * 1.1 * cc - 0.35 * 4.3 * sd) * 420 * free
            const dxC = cxp - x, dyC = (cyp - y) * 1.6
            const distance = Math.hypot(dxC, dyC) / u
            const gravity = distance < 0.14 ? 0.15 : 0.15 + (distance - 0.14) * 6
            ax += dxC * gravity * 2.2 * free
            ay += dyC * gravity * 1.6 * free
          }
          const ti = target[i]
          if (pull > 0 && ti >= 0) {
            ax += (tx[ti] - x) * 9 * pull - vx[i] * 3.2 * pull
            ay += (ty[ti] - y) * 9 * pull - vy[i] * 3.2 * pull
          }
          if (hawk) {
            const dx = x - hx, dy = y - hy, distance2 = dx * dx + dy * dy
            if (distance2 < hawkR * hawkR) {
              const distance = Math.sqrt(distance2) + 0.01
              const force = (1 - distance / hawkR) * 5200
              ax += dx / distance * force; ay += dy / distance * force
            }
          }
          let nvx = (vx[i] + ax * dt) * (1 - 1.1 * dt)
          let nvy = (vy[i] + ay * dt) * (1 - 1.1 * dt)
          const speed = Math.hypot(nvx, nvy)
          const cap = 520 + 380 * pull
          if (speed > cap) { nvx *= cap / speed; nvy *= cap / speed }
          vx[i] = nvx; vy[i] = nvy
          px[i] = x + nvx * dt; py[i] = y + nvy * dt
          if (speed > 0.02) {
            const normalizedSpeed = Math.min(speed, cap)
            faceX[i] = nvx / normalizedSpeed; faceY[i] = nvy / normalizedSpeed
          }
          phase[i] += dt * (9 + Math.min(speed, cap) * 0.02)
        }
        draw()
        if (canAnimate()) raf = requestAnimationFrame(frame)
      } catch { fail() }
    }

    function sync() {
      if (!alive || !healthy) return
      if (canAnimate()) {
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
      } else {
        stop()
        resetPointer()
        if (visible && pageVisible) { try { draw(reduced) } catch { fail() } }
      }
    }
    function scheduleLayout(force = false) {
      forceResample = forceResample || force
      if (resizeTimer) return
      resizeTimer = window.setTimeout(() => {
        resizeTimer = 0
        const forceNow = forceResample
        forceResample = false
        layout(forceNow)
      }, 64)
    }
    function onMove(event: PointerEvent) {
      if (!finePointer || reduced || opts.current.paused || !opts.current.interactive || event.pointerType === "touch") return
      const rect = canvas!.getBoundingClientRect()
      hx = event.clientX - rect.left; hy = event.clientY - rect.top
    }
    function onVisibility() { pageVisible = !document.hidden; resetPointer(); sync() }
    function onMotion() { reduced = motionQuery.matches; resetPointer(); sync() }
    function onPointerCapability() { finePointer = pointerQuery.matches; resetPointer() }
    function onResize() { scheduleLayout() }
    function onContextLost(event: Event) { event.preventDefault(); fail() }
    function onContextRestored() { if (alive) { healthy = true; layout(true) } }

    const rect = root.getBoundingClientRect()
    visible = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth
    const engine: Engine = {
      sync,
      palette: () => {
        if (!alive || !healthy) return
        try { makeSky(); draw(reduced); sync() } catch { fail() }
      },
    }
    engineRef.current = engine
    layout(true)
    const ro = new ResizeObserver(() => scheduleLayout())
    ro.observe(root)
    const io = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false
      sync()
    })
    io.observe(root)
    root.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", resetPointer)
    root.addEventListener("pointercancel", resetPointer)
    window.addEventListener("blur", resetPointer)
    window.addEventListener("resize", onResize, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)
    motionQuery.addEventListener("change", onMotion)
    pointerQuery.addEventListener("change", onPointerCapability)
    canvas.addEventListener("contextlost", onContextLost)
    canvas.addEventListener("contextrestored", onContextRestored)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => { if (alive) scheduleLayout(true) }).catch(() => {})
    }
    return () => {
      alive = false
      stop()
      window.clearTimeout(resizeTimer)
      ro.disconnect(); io.disconnect()
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", resetPointer)
      root.removeEventListener("pointercancel", resetPointer)
      window.removeEventListener("blur", resetPointer)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
      motionQuery.removeEventListener("change", onMotion)
      pointerQuery.removeEventListener("change", onPointerCapability)
      canvas.removeEventListener("contextlost", onContextLost)
      canvas.removeEventListener("contextrestored", onContextRestored)
      if (engineRef.current === engine) engineRef.current = null
    }
  }, [word, birds, reeds, fontFamily])

  React.useEffect(() => { engineRef.current?.sync() }, [paused, interactive, flyFor, holdFor])
  React.useEffect(() => { engineRef.current?.palette() }, [colors.skyTop, colors.skyLow, colors.sun, colors.ink])

  return (
    <div ref={rootRef} className={"mmw-root " + className} data-ready={ready ? "true" : "false"}
      style={{ height, "--mmw-sky": colors.skyTop, "--mmw-ink": colors.ink, "--mmw-font": fontFamily } as React.CSSProperties}>
      <style>{MMW_CSS}</style>
      <span className="mmw-static" aria-hidden="true">{word}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="mmw-sr">{word}</span>
      {children ? <div className="mmw-over">{children}</div> : null}
    </div>
  )
}
