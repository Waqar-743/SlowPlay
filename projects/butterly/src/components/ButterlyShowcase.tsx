'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Minus,
  MoveHorizontal,
  Plus,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import cookieCloseupImg from '@/src/assets/images/butterly_cookie_closeup_1796154176566.jpg';
import TinStageCanvas, { TinStageHandle } from '@/components/TinStageCanvas';
import { RibbonMarquee, SectionWave } from '@/components/RibbonMarquee';
import {
  CartDrawer,
  CustomizeDrawer,
  StoreLocatorModal,
} from '@/components/DrawersAndModals';
import {
  addOrMergeCartItem,
  calculateCartTotals,
  CartItem,
  clampQuantity,
  COOKIE_ASSORTMENT,
  CookieVariety,
  formatCurrency,
  LidMode,
  TIN_SIZE_LIST,
  TIN_SIZES,
  TIN_THEMES,
  TinSizeId,
  TinTheme,
  TinThemeId,
  updateCartItemQuantity,
  ViewMode,
} from '@/lib/showcase';

const SECTION_IDS = ['hero', 's2', 's3', 's4'] as const;

const SECTION_LABELS = [
  { id: 'hero', num: '01', label: 'Showcase' },
  { id: 's2', num: '02', label: 'Crunch' },
  { id: 's3', num: '03', label: 'Craft' },
  { id: 's4', num: '04', label: 'Keepsake' },
] as const;

function buildSectionBackground(
  theme: TinTheme,
  glowSize: string,
  glowCenter: string
): string {
  return [
    `radial-gradient(${glowSize} at ${glowCenter}, ${theme.glowInner} 0%, ${theme.glowMid} 30%, transparent 70%)`,
    `linear-gradient(90deg, ${theme.vignette} 0%, transparent 24%, transparent 76%, ${theme.vignette} 100%)`,
    theme.stage,
  ].join(', ');
}

export default function ButterlyShowcase() {
  const stageRef = useRef<TinStageHandle | null>(null);
  const dragPointerIdRef = useRef<number | null>(null);
  const lastDragXRef = useRef<number>(0);

  // Live product & customization state
  const [brandName, setBrandName] = useState<string>('Butterly');
  const [subtitle, setSubtitle] = useState<string>('Danish Butter Cookies');
  const [themeId, setThemeId] = useState<TinThemeId>('cobalt');
  const [size, setSize] = useState<TinSizeId>('300g');
  const [quantity, setQuantity] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('tin');
  const [lidMode, setLidMode] = useState<LidMode>('open');
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [activeVarietyId, setActiveVarietyId] =
    useState<CookieVariety['id']>('swirl');

  // UI & drawer state
  const [activeSection, setActiveSection] = useState<number>(0);
  const [tinThumbnail, setTinThumbnail] = useState<string | null>(null);
  const [stageReady, setStageReady] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [isDraggingSpin, setIsDraggingSpin] = useState<boolean>(false);

  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [customizeOpen, setCustomizeOpen] = useState<boolean>(false);
  const [storesOpen, setStoresOpen] = useState<boolean>(false);

  // Pre-seed deterministic starter item? Start with 1 signature tin or clean bag?
  // Let's seed 1 signature 300g tin so the bag badge feels alive right away (like the reference badge)
  // AND clicking Add to Bag increments it clearly.
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'butterly__300g__cobalt',
      brandName: 'Butterly',
      subtitle: 'Danish Butter Cookies',
      size: '300g',
      themeId: 'cobalt',
      themeName: 'Cobalt Classic',
      unitPrice: TIN_SIZES['300g'].price,
      quantity: 1,
    },
  ]);

  const theme = TIN_THEMES[themeId];
  const selectedSizeOption = TIN_SIZES[size];
  const cartTotals = calculateCartTotals(cartItems);
  const displayBrand = brandName.trim() || 'Butterly';
  const activeVariety =
    COOKIE_ASSORTMENT.find((v) => v.id === activeVarietyId) ??
    COOKIE_ASSORTMENT[0];

  // Sync document background with active finish so overscroll matches seamlessly
  useEffect(() => {
    document.documentElement.style.backgroundColor = theme.deep;
    document.body.style.backgroundColor = theme.stage;
  }, [theme.deep, theme.stage]);

  // Keyboard arrow support for spinning the 3D tin when no input is focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        stageRef.current?.nudgeRotation(-Math.PI / 2);
      } else if (e.key === 'ArrowRight') {
        stageRef.current?.nudgeRotation(Math.PI / 2);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleAddToBag = () => {
    setCartItems((prev) =>
      addOrMergeCartItem(prev, {
        brandName: displayBrand,
        subtitle: subtitle.trim() || 'Danish Butter Cookies',
        size,
        themeId,
        themeName: theme.name,
        unitPrice: selectedSizeOption.price,
        quantity,
      })
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
    setCartOpen(true);
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, id, delta));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleResetCustomization = () => {
    setBrandName('Butterly');
    setSubtitle('Danish Butter Cookies');
    setThemeId('cobalt');
    setLidMode('open');
    setAutoSpin(true);
  };

  // Drag-to-spin pointer capture handlers
  const onSpinPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragPointerIdRef.current = e.pointerId;
    lastDragXRef.current = e.clientX;
    setIsDraggingSpin(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onSpinPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - lastDragXRef.current;
    lastDragXRef.current = e.clientX;
    stageRef.current?.applyDragDelta(dx);
  };

  const onSpinPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    dragPointerIdRef.current = null;
    setIsDraggingSpin(false);
    stageRef.current?.endDrag();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      className="relative w-full text-white"
      style={{ backgroundColor: theme.stage }}
      data-brand={displayBrand}
      data-theme={themeId}
      data-active-section={activeSection}
    >
      {/* Fixed Full-Viewport Transparent 3D Canvas (z-6) */}
      <TinStageCanvas
        ref={stageRef}
        brandName={displayBrand}
        subtitle={subtitle}
        size={size}
        theme={theme}
        viewMode={viewMode}
        lidMode={lidMode}
        autoSpin={autoSpin}
        sectionIds={SECTION_IDS}
        onSectionChange={setActiveSection}
        onThumbnailReady={setTinThumbnail}
        onReady={() => setStageReady(true)}
      />

      {/* Minimal Right-Edge 4-Chapter Progress Rail */}
      <aside
        aria-label="Scroll chapters"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-[8] flex-col gap-3"
      >
        {SECTION_LABELS.map((sec, idx) => {
          const isActive = activeSection === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to section ${sec.num}: ${sec.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="group flex items-center justify-end gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <span
                className={`text-[11px] font-bold tabular-nums transition-opacity duration-200 ${
                  isActive
                    ? 'opacity-100 text-white'
                    : 'opacity-45 group-hover:opacity-90 text-white'
                }`}
              >
                {sec.num}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-white'
                    : 'w-2.5 bg-white/45 group-hover:w-4 group-hover:bg-white/80'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* ================================================================= */}
      {/* SECTION 1: HERO (100vh, overflow-hidden)                          */}
      {/* ================================================================= */}
      <section
        id="hero"
        style={{
          background: buildSectionBackground(theme, '48% 60%', '50% 46%'),
        }}
        className={`relative w-full h-screen min-h-[640px] md:min-h-[680px] overflow-hidden transition-opacity duration-500 ${
          stageReady ? 'opacity-100' : 'opacity-95'
        }`}
      >
        {/* Top Bar Contract: 3 clean zones (Brand Wordmark — 4 Nav Links — 1 Primary Bag Action) */}
        <header className="absolute top-0 left-0 right-0 z-[8] flex items-center justify-between gap-4 md:gap-8 px-4 sm:px-8 md:px-14 pt-5 md:pt-9">
          {/* Zone 1: Brand Wordmark + Classic Swash */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="relative inline-flex flex-col shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-white rounded"
          >
            <span className="font-[family-name:var(--font-wordmark)] text-[28px] sm:text-[36px] md:text-[46px] leading-none text-white pb-1">
              {displayBrand}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="w-[96%] ml-[4%] h-[9px] md:h-[12px] text-white"
            >
              <path
                d="M2 11 C60 3 120 2 198 6 C140 5 70 7 6 13 Z"
                fill="currentColor"
              />
            </svg>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-white/90"
          >
            <a
              href="#s2"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('s2');
              }}
              className="whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Story
            </a>
            <a
              href="#s3"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('s3');
              }}
              className="whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Craft
            </a>
            <a
              href="#s4"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('s4');
              }}
              className="whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Keepsake Tin
            </a>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          </nav>

          {/* Zone 3: Single Primary Bag Action (with quick mobile Customize trigger inside drawer/hero) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              aria-label="Customize tin brand and finish"
              className="md:hidden h-10 px-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag, ${cartTotals.totalCount} items`}
              style={{ backgroundColor: theme.ink }}
              className="relative h-11 md:h-12 px-4 md:px-5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2.5 shadow-lg hover:scale-[1.03] transition-transform whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ShoppingBag className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              <span>Bag</span>
              <span
                data-testid="cart-badge-count"
                className="min-w-6 h-6 px-1.5 rounded-full bg-[#F4EFE4] text-[#071A4D] text-xs font-bold tabular-nums inline-flex items-center justify-center"
              >
                {cartTotals.totalCount}
              </span>
            </button>
          </div>
        </header>

        {/* Desktop Vertical Rotated Headline (Iconic Butterly Left Anchor) */}
        <h1
          style={{
            transform: 'rotate(-90deg) translateY(100%)',
            transformOrigin: 'left bottom',
          }}
          className="hidden md:block absolute z-[7] left-[calc(42*var(--u))] bottom-[27vh] font-[family-name:var(--font-display)] font-black text-[calc(68*var(--u))] leading-[0.9] tracking-[-0.01em] text-white whitespace-nowrap select-none pointer-events-none"
        >
          <span className="block">Not just</span>
          <span className="block">butter cookies.</span>
        </h1>

        {/* Mobile Compact Headline (Top-Left below Nav) */}
        <h1 className="md:hidden absolute z-[7] left-4 top-[74px] max-w-[190px] font-[family-name:var(--font-display)] font-black text-[34px] leading-[0.95] tracking-[-0.01em] text-white text-balance pointer-events-none">
          Not just butter cookies.
        </h1>

        {/* Orbit Ring SVG seated beneath the 3D Tin (z-5, behind 3D canvas) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[5] top-[46%] w-[260px] h-[54px] md:top-[62%] md:w-[calc(840*var(--u))] md:h-[calc(118*var(--u))]"
        >
          <svg
            viewBox="0 0 900 130"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            <ellipse
              cx="450"
              cy="65"
              rx="446"
              ry="60"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Interactive 360° Drag Handle centered on Orbit Ring front rim (z-9) */}
        <button
          type="button"
          onPointerDown={onSpinPointerDown}
          onPointerMove={onSpinPointerMove}
          onPointerUp={onSpinPointerUp}
          onPointerCancel={onSpinPointerUp}
          aria-label="Drag horizontally to spin the 3D cookie tin"
          title="Drag left or right to spin the 3D tin"
          style={{ backgroundColor: theme.ink }}
          className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9] top-[52.5%] md:top-[69%] w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-white/80 text-white flex items-center justify-center shadow-lg transition-transform touch-none select-none focus-visible:outline-2 focus-visible:outline-white ${
            isDraggingSpin
              ? 'cursor-grabbing scale-110'
              : 'cursor-grab hover:scale-105'
          }`}
        >
          <MoveHorizontal className="w-4 h-4 md:w-5 md:h-5" />
        </button>

        {/* Hero Lower Control Strip (z-7, zero collision with 3D tin above) */}
        <div className="absolute inset-x-0 bottom-0 z-[7] px-4 sm:px-8 md:px-14 pb-5 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-4 md:gap-6">
            {/* Bottom-Left: Interactive View Thumbnails + Attributable Review */}
            <div className="hidden md:flex flex-col gap-3 max-w-[360px]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode('tin')}
                  aria-label="Show full 3D cookie tin view"
                  aria-pressed={viewMode === 'tin'}
                  className={`relative w-[76px] h-[76px] rounded-2xl overflow-hidden bg-[#EDE6D6] border-[3px] transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white ${
                    viewMode === 'tin'
                      ? 'border-white scale-[1.03] shadow-lg'
                      : 'border-white/30 opacity-85 hover:opacity-100'
                  }`}
                >
                  {tinThumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tinThumbnail}
                      alt={`${displayBrand} 3D tin studio angle`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center font-[family-name:var(--font-wordmark)] text-sm text-[#1A3FA8]">
                      {displayBrand}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('closeup')}
                  aria-label="Zoom into cookies inside the tin"
                  aria-pressed={viewMode === 'closeup'}
                  className={`relative w-[76px] h-[76px] rounded-2xl overflow-hidden bg-[#F0C98A] border-[3px] transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white ${
                    viewMode === 'closeup'
                      ? 'border-white scale-[1.03] shadow-lg'
                      : 'border-white/30 opacity-85 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={cookieCloseupImg}
                    alt="Close-up of piped Danish swirl and sugared pretzel butter cookies"
                    fill
                    sizes="80px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </button>

                <div className="text-xs text-white/80 leading-snug">
                  <p className="font-bold text-white">
                    {viewMode === 'tin' ? 'Full Tin View' : 'Cookie Close-Up'}
                  </p>
                  <p className="mt-0.5 text-white/75">
                    Tap to switch angle or drag the handle above.
                  </p>
                </div>
              </div>

              <blockquote className="text-sm leading-relaxed text-white/95">
                &ldquo;The perfect balance of buttery crisp and melt-in-your-mouth.
                These are next level.&rdquo;
                <footer className="mt-1 text-xs text-white/70">
                  Maja Lind · Pastry Critic, Copenhagen
                </footer>
              </blockquote>
            </div>

            {/* Bottom-Center: Bold Price + Serving Spec + Quantity Stepper */}
            <div className="flex flex-col items-center text-center gap-1.5 md:gap-2">
              <div
                data-testid="hero-price"
                className="font-[family-name:var(--font-display)] font-black text-[46px] sm:text-[54px] md:text-[78px] leading-[0.95] tracking-[-0.01em] tabular-nums text-white"
              >
                {formatCurrency(selectedSizeOption.price)}
              </div>
              <p className="text-xs md:text-[13px] text-white/80">
                {selectedSizeOption.servingNote}
              </p>

              <div
                className="flex items-center gap-2 mt-1"
                aria-label="Quantity selector"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                  aria-label="Decrease tin quantity"
                  style={{ backgroundColor: theme.ink }}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full text-white font-bold flex items-center justify-center hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  data-testid="hero-quantity"
                  style={{ backgroundColor: theme.ink }}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full text-white font-bold text-base md:text-lg tabular-nums inline-flex items-center justify-center"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                  aria-label="Increase tin quantity"
                  style={{ backgroundColor: theme.ink }}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full text-white font-bold flex items-center justify-center hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom-Right: Quarter-Turn Spin Arrows + Size Selector + Primary Add CTA */}
            <div className="flex flex-col items-center md:items-end gap-3">
              {/* Mobile View Thumbnails + Spin Arrows compact row */}
              <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
                <div className="flex md:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('tin')}
                    aria-label="Show full 3D tin view"
                    className={`relative w-11 h-11 rounded-xl overflow-hidden bg-[#EDE6D6] border-2 ${
                      viewMode === 'tin' ? 'border-white' : 'border-white/30'
                    }`}
                  >
                    {tinThumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={tinThumbnail}
                        alt="3D tin view"
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('closeup')}
                    aria-label="Zoom into cookies view"
                    className={`relative w-11 h-11 rounded-xl overflow-hidden bg-[#F0C98A] border-2 ${
                      viewMode === 'closeup' ? 'border-white' : 'border-white/30'
                    }`}
                  >
                    <Image
                      src={cookieCloseupImg}
                      alt="Cookies closeup"
                      fill
                      sizes="48px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => stageRef.current?.nudgeRotation(-Math.PI / 2)}
                    aria-label="Rotate tin left 90 degrees"
                    className="w-11 h-11 md:w-14 md:h-14 rounded-full border-2 border-white/85 text-white hover:bg-white/12 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stageRef.current?.nudgeRotation(Math.PI / 2)}
                    aria-label="Rotate tin right 90 degrees"
                    style={{ color: theme.ink }}
                    className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-white hover:scale-105 flex items-center justify-center shadow-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                </div>
              </div>

              {/* Weight Selector + Primary CTA */}
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
                {TIN_SIZE_LIST.map((option) => {
                  const isSelected = option.id === size;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSize(option.id)}
                      aria-pressed={isSelected}
                      style={
                        isSelected
                          ? { backgroundColor: theme.ink, borderColor: theme.ink }
                          : undefined
                      }
                      className={`h-10 md:h-11 px-4 rounded-full text-sm font-bold border-[1.5px] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                        isSelected
                          ? 'text-white shadow-md'
                          : 'border-white/85 text-white hover:bg-white hover:text-[#071A4D]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={handleAddToBag}
                  style={{ backgroundColor: theme.ink }}
                  className="h-12 md:h-14 px-7 md:px-9 rounded-full font-[family-name:var(--font-display)] font-black text-xl md:text-2xl tracking-[-0.01em] text-white shadow-xl hover:scale-[1.04] transition-transform inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <span>Taste It</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: DISCOVER THE CRUNCH + CURVED CREAM RIBBON MARQUEE      */}
      {/* ================================================================= */}
      <section
        id="s2"
        style={{
          background: buildSectionBackground(theme, '44% 62%', '70% 58%'),
        }}
        className="relative w-full min-h-screen flex items-start md:items-center overflow-visible py-28 md:py-0"
      >
        <RibbonMarquee
          brandName={displayBrand}
          creamColor={theme.cream}
          markColor={theme.mark}
        />

        <div className="relative z-[7] w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pt-12 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[520px]"
          >
            <h2 className="font-[family-name:var(--font-display)] font-black text-[44px] sm:text-[56px] md:text-[74px] leading-[0.95] tracking-[-0.01em] text-white text-balance mb-6">
              Discover the crunch in every bite.
            </h2>
            <p className="text-base md:text-[19px] leading-[1.48] text-white/92 max-w-[430px] mb-8">
              Golden, buttery, and slow baked in small batches. {displayBrand}{' '}
              cookies bring a little more joy to your day — share them, gift
              them, or keep the whole tin on your desk.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('s3')}
              style={{ backgroundColor: theme.ink }}
              className="h-13 md:h-14 px-8 rounded-full font-[family-name:var(--font-display)] font-black text-xl md:text-[22px] text-white hover:scale-[1.04] transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Discover
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: HAND-PIPED CRAFT + INTERACTIVE ASSORTMENT + WAVE       */}
      {/* ================================================================= */}
      <section
        id="s3"
        style={{
          background: buildSectionBackground(theme, '44% 60%', '28% 48%'),
        }}
        className="relative w-full min-h-screen flex items-start md:items-center overflow-visible py-28 md:py-0"
      >
        <div className="relative z-[7] w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 flex justify-start md:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-[46%] max-w-[560px]"
          >
            <h2 className="font-[family-name:var(--font-display)] font-black text-[44px] sm:text-[56px] md:text-[74px] leading-[0.95] tracking-[-0.01em] text-white text-balance mb-5">
              A crumb that feels different.
            </h2>
            <p className="text-base md:text-[19px] leading-[1.48] text-white/92 max-w-[460px] mb-6">
              Real cultured butter, a pinch of sea salt, and nothing artificial.
              Every ring, swirl, and pretzel is piped by hand, then baked until
              the edges turn golden.
            </p>

            {/* Interactive Cookie Tasting Switcher (streamlined engagement inside Craft section) */}
            <div className="mb-7 max-w-[460px]">
              <div
                role="tablist"
                aria-label="Cookie assortment tasting notes"
                className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-black/20 mb-3.5"
              >
                {COOKIE_ASSORTMENT.map((variety) => {
                  const isCurrent = variety.id === activeVariety.id;
                  return (
                    <button
                      key={variety.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveVarietyId(variety.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#F4EFE4] text-[#071A4D]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {variety.name}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-black/18 border border-white/15">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#F4EFE4] font-bold">
                  <span>{activeVariety.butterPercent}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVariety.texture}</span>
                </div>
                <p className="text-sm text-white/92 mt-1.5 leading-relaxed">
                  {activeVariety.tastingNote} {activeVariety.craftDetail}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStoresOpen(true)}
              style={{ backgroundColor: theme.ink }}
              className="h-13 md:h-14 px-8 rounded-full font-[family-name:var(--font-display)] font-black text-xl md:text-[22px] text-white hover:scale-[1.04] transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Find a Store
            </button>
          </motion.div>
        </div>

        <SectionWave creamColor={theme.cream} />
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: DESIGNED TO BE SEEN + CUSTOMIZE YOUR OWN TIN           */}
      {/* ================================================================= */}
      <section
        id="s4"
        style={{
          background: buildSectionBackground(theme, '44% 62%', '70% 55%'),
        }}
        className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden pt-32 pb-8 md:pt-0"
      >
        <div className="relative z-[7] flex-1 flex items-start md:items-center w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[520px]"
          >
            <h2 className="font-[family-name:var(--font-display)] font-black text-[44px] sm:text-[56px] md:text-[74px] leading-[0.95] tracking-[-0.01em] text-white text-balance mb-6">
              Designed to be seen. Not just eaten.
            </h2>
            <p className="text-base md:text-[19px] leading-[1.48] text-white/92 max-w-[440px] mb-8">
              An embossed metal tin with warm gold trim that keeps every cookie
              crisp, then stays on your shelf long after the last crumb is gone.
              Personalize the label and enamel finish live on this 3D tin.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCustomizeOpen(true)}
                style={{ backgroundColor: theme.ink }}
                className="h-13 md:h-14 px-8 rounded-full font-[family-name:var(--font-display)] font-black text-xl md:text-[22px] text-white hover:scale-[1.04] transition-transform inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Customize Tin</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="h-13 md:h-14 px-6 rounded-full border-2 border-white/80 text-white font-bold text-sm hover:bg-white hover:text-[#071A4D] transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ArrowUp className="w-4 h-4" />
                <span>Explore Tin</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quiet Footer */}
        <footer className="relative z-[7] w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/75">
          <div className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-wordmark)] text-lg text-white">
              {displayBrand}
            </span>
            <span aria-hidden="true">·</span>
            <span>Small-Batch Embossed Tins</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setStoresOpen(true)}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Stockists
            </button>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Custom Studio
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Bag ({cartTotals.totalCount})
            </button>
          </div>
        </footer>
      </section>

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        theme={theme}
        onUpdateQty={handleUpdateCartQty}
        onClearCart={handleClearCart}
      />

      <CustomizeDrawer
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        brandName={brandName}
        subtitle={subtitle}
        themeId={themeId}
        lidMode={lidMode}
        autoSpin={autoSpin}
        theme={theme}
        onChangeBrandName={setBrandName}
        onChangeSubtitle={setSubtitle}
        onChangeThemeId={setThemeId}
        onChangeLidMode={setLidMode}
        onToggleAutoSpin={() => setAutoSpin((s) => !s)}
        onResetDefaults={handleResetCustomization}
      />

      <StoreLocatorModal
        open={storesOpen}
        onClose={() => setStoresOpen(false)}
        brandName={displayBrand}
        theme={theme}
      />
    </div>
  );
}
