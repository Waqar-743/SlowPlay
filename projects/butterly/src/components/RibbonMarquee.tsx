'use client';

import { useEffect, useRef } from 'react';

interface RibbonMarqueeProps {
  brandName: string;
  creamColor: string;
  markColor: string;
}

export function RibbonMarquee({
  brandName,
  creamColor,
  markColor,
}: RibbonMarqueeProps) {
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const textElRef = useRef<SVGTextElement | null>(null);

  const safeBrand = brandName.trim() || 'Butterly';
  const phrase = `share anywhere with ${safeBrand} — `;
  const repeatedPhrase = phrase.repeat(5);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let offset = 0;
    let lastTime = performance.now();
    let unitLength = 1050;

    const measure = () => {
      try {
        const textEl = textElRef.current;
        if (textEl && typeof textEl.getComputedTextLength === 'function') {
          const totalLen = textEl.getComputedTextLength();
          if (totalLen > 100) {
            unitLength = totalLen / 5;
          }
        }
      } catch {
        // Keep safe fallback length
      }
    };

    measure();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;
      offset -= 68 * dt;
      if (offset <= -unitLength) {
        offset += unitLength;
      }
      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${offset.toFixed(1)}px`);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [repeatedPhrase]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 w-full z-[4] overflow-visible -top-[8px] h-[90px] md:-top-[calc(30*var(--u))] md:h-[calc(260*var(--u))]"
    >
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <path
            id="butterly-ribbon-path"
            d="M-260 70 C 120 30, 380 210, 760 190 S 1300 40, 1700 70"
          />
        </defs>
        <use
          href="#butterly-ribbon-path"
          fill="none"
          stroke={creamColor}
          strokeWidth={150}
          strokeLinecap="round"
        />
        <text
          ref={textElRef}
          dy="29"
          fill={markColor}
          className="font-[family-name:var(--font-display)] font-black tracking-[-0.01em] select-none"
          style={{ fontSize: '82px' }}
        >
          <textPath
            ref={textPathRef}
            href="#butterly-ribbon-path"
            startOffset="0px"
          >
            {repeatedPhrase}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

interface SectionWaveProps {
  creamColor: string;
}

export function SectionWave({ creamColor }: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 w-full z-[4] overflow-visible -bottom-[48px] h-[110px] md:-bottom-[calc(150*var(--u))] md:h-[calc(300*var(--u))]"
    >
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <path
          d="M-80 150 C 140 60, 330 40, 560 110 S 980 250, 1180 170 S 1420 40, 1540 80"
          fill="none"
          stroke={creamColor}
          strokeWidth={130}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
