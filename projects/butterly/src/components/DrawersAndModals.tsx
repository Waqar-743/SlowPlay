'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  MapPin,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import bakeryCraftImg from '@/src/assets/images/butterly_bakery_craft_1796154177518.jpg';
import {
  calculateCartTotals,
  CartItem,
  CheckoutFormInput,
  formatCurrency,
  LidMode,
  STOCKIST_STORES,
  StockistStore,
  TIN_THEME_LIST,
  TinTheme,
  TinThemeId,
  validateCheckoutForm,
} from '@/lib/showcase';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  theme: TinTheme;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  theme,
  onUpdateQty,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [form, setForm] = useState<CheckoutFormInput>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});
  const [orderRef, setOrderRef] = useState<string>('');
  const [confirmedTotal, setConfirmedTotal] = useState<number>(0);

  const totals = calculateCartTotals(items);
  const progressPct = Math.min(
    100,
    Math.round((totals.subtotal / totals.freeShippingThreshold) * 100)
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setConfirmedTotal(totals.grandTotal);
    setOrderRef(`BT-${Math.floor(100000 + Math.random() * 900000)}`);
    onClearCart();
    setCheckoutStep('confirmed');
  };

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
      setForm({
        fullName: '',
        email: '',
        address: '',
        city: '',
        postalCode: '',
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: theme.ink }}
            className="relative z-10 w-full max-w-md h-full flex flex-col text-white shadow-2xl border-l border-white/12"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/12">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F4EFE4]" />
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-black tracking-[-0.01em]">
                  {checkoutStep === 'bag'
                    ? `Your Bag (${totals.totalCount})`
                    : checkoutStep === 'checkout'
                      ? 'Express Checkout'
                      : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkoutStep === 'confirmed' ? (
              <div className="flex-1 p-6 flex flex-col justify-center items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#F4EFE4] text-[#071A4D] flex items-center justify-center">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-black">
                  Baking Your Batch
                </h3>
                <p className="text-sm text-white/85 max-w-xs leading-relaxed">
                  Order <span className="font-bold text-[#F4EFE4] tabular-nums">{orderRef}</span> for{' '}
                  <span className="font-bold text-[#F4EFE4] tabular-nums">
                    {formatCurrency(confirmedTotal)}
                  </span>{' '}
                  is confirmed and preparing for dispatch to {form.city || 'your address'}.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-4 px-7 py-3 rounded-full bg-[#F4EFE4] text-[#071A4D] font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Return to Showcase
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center gap-3">
                <ShoppingBag className="w-10 h-10 text-white/40" />
                <p className="font-[family-name:var(--font-display)] text-2xl font-black">
                  Your tin bag is empty
                </p>
                <p className="text-sm text-white/75 max-w-xs">
                  Choose a tin weight in the showcase and add your first batch of golden butter cookies.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-3 px-6 py-2.5 rounded-full bg-white text-[#071A4D] font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Explore Tins
                </button>
              </div>
            ) : checkoutStep === 'bag' ? (
              <>
                <div className="px-6 py-3.5 bg-white/6 border-b border-white/10">
                  <div className="flex items-center justify-between text-xs text-white/85 mb-2">
                    <span>
                      {totals.qualifiesForFreeShipping
                        ? 'Complimentary express shipping unlocked'
                        : `Add ${formatCurrency(totals.remainingForFreeShipping)} more for free express shipping`}
                    </span>
                    <span className="tabular-nums font-bold">{progressPct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F4EFE4] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-white/8 border border-white/10 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-[family-name:var(--font-wordmark)] text-xl leading-tight text-white">
                            {item.brandName}
                          </p>
                          <p className="text-xs text-white/75 mt-1">
                            {item.size} Tin · {item.themeName}
                          </p>
                        </div>
                        <p className="font-bold text-base tabular-nums text-[#F4EFE4]">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity for ${item.brandName} ${item.size}`}
                            className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity for ${item.brandName} ${item.size}`}
                            className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -item.quantity)}
                          aria-label={`Remove ${item.brandName} ${item.size} from bag`}
                          className="text-xs text-white/65 hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t border-white/12 space-y-3 bg-black/15">
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">
                      {formatCurrency(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Express Shipping</span>
                    <span className="tabular-nums font-medium">
                      {totals.shippingCost === 0 ? 'Free' : formatCurrency(totals.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span className="tabular-nums text-[#F4EFE4]">
                      {formatCurrency(totals.grandTotal)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#F4EFE4] text-[#071A4D] font-[family-name:var(--font-display)] text-xl font-black tracking-[-0.01em] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                noValidate
                className="flex-1 flex flex-col overflow-y-auto"
              >
                <div className="flex-1 p-6 space-y-4">
                  <p className="text-xs text-white/75">
                    Express dispatch for {totals.totalCount} tin{totals.totalCount === 1 ? '' : 's'} ·{' '}
                    <span className="font-bold text-[#F4EFE4] tabular-nums">
                      {formatCurrency(totals.grandTotal)}
                    </span>
                  </p>

                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-medium text-white/85 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Clara Lindholm"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#FFD49E] mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-email" className="block text-xs font-medium text-white/85 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="clara@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#FFD49E] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-address" className="block text-xs font-medium text-white/85 mb-1.5">
                      Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="42 Bredgade Street"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                    />
                    {errors.address && (
                      <p className="text-xs text-[#FFD49E] mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="checkout-city" className="block text-xs font-medium text-white/85 mb-1.5">
                        City
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Copenhagen"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                      />
                      {errors.city && (
                        <p className="text-xs text-[#FFD49E] mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-postal" className="block text-xs font-medium text-white/85 mb-1.5">
                        Postal Code
                      </label>
                      <input
                        id="checkout-postal"
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="1260"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                      />
                      {errors.postalCode && (
                        <p className="text-xs text-[#FFD49E] mt-1">{errors.postalCode}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-white/12 flex items-center gap-3 bg-black/15">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('bag')}
                    className="px-4 py-3 rounded-full border border-white/30 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-6 rounded-full bg-[#F4EFE4] text-[#071A4D] font-[family-name:var(--font-display)] text-lg font-black hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Complete Order · {formatCurrency(totals.grandTotal)}
                  </button>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

interface CustomizeDrawerProps {
  open: boolean;
  onClose: () => void;
  brandName: string;
  subtitle: string;
  themeId: TinThemeId;
  lidMode: LidMode;
  autoSpin: boolean;
  theme: TinTheme;
  onChangeBrandName: (name: string) => void;
  onChangeSubtitle: (sub: string) => void;
  onChangeThemeId: (id: TinThemeId) => void;
  onChangeLidMode: (mode: LidMode) => void;
  onToggleAutoSpin: () => void;
  onResetDefaults: () => void;
}

export function CustomizeDrawer({
  open,
  onClose,
  brandName,
  subtitle,
  themeId,
  lidMode,
  autoSpin,
  theme,
  onChangeBrandName,
  onChangeSubtitle,
  onChangeThemeId,
  onChangeLidMode,
  onToggleAutoSpin,
  onResetDefaults,
}: CustomizeDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end pointer-events-none"
          role="dialog"
          aria-modal="false"
          aria-label="Customize Product Tin"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: theme.ink }}
            className="pointer-events-auto relative z-10 w-full max-w-sm h-full flex flex-col text-white shadow-2xl border-l border-white/15"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/12">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-black tracking-[-0.01em]">
                  Custom Tin Studio
                </h2>
                <p className="text-xs text-white/70 mt-0.5">
                  Preview your own brand &amp; finish live on the 3D tin
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close custom tin studio"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              <div className="space-y-3">
                <label htmlFor="custom-brand-input" className="block text-xs font-bold text-white/85">
                  Brand Wordmark (Painted on 3D Tin)
                </label>
                <input
                  id="custom-brand-input"
                  type="text"
                  maxLength={18}
                  value={brandName}
                  onChange={(e) => onChangeBrandName(e.target.value)}
                  placeholder="Butterly"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="custom-subtitle-input" className="block text-xs font-bold text-white/85">
                  Product Subtitle
                </label>
                <input
                  id="custom-subtitle-input"
                  type="text"
                  maxLength={28}
                  value={subtitle}
                  onChange={(e) => onChangeSubtitle(e.target.value)}
                  placeholder="Danish Butter Cookies"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#F4EFE4]"
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-white/85">
                  Enamel Tin &amp; Stage Palette
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {TIN_THEME_LIST.map((option) => {
                    const active = option.id === themeId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onChangeThemeId(option.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-white/18 border-[#F4EFE4]'
                            : 'bg-white/6 border-white/12 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="w-4 h-4 rounded-full border border-white/50 shrink-0"
                            style={{ backgroundColor: option.tinPaint }}
                          />
                          <span className="text-xs font-bold truncate">
                            {option.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/65 leading-snug">
                          {option.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-white/85">Lid Presentation</p>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/10">
                  <button
                    type="button"
                    onClick={() => onChangeLidMode('open')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      lidMode === 'open'
                        ? 'bg-[#F4EFE4] text-[#071A4D]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Floating Open
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLidMode('sealed')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      lidMode === 'sealed'
                        ? 'bg-[#F4EFE4] text-[#071A4D]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Sealed Gift Tin
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/12">
                <div>
                  <p className="text-xs font-bold text-white">Turntable Rotation</p>
                  <p className="text-[11px] text-white/65">
                    Pause or resume continuous 360° spin
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleAutoSpin}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
                >
                  {autoSpin ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 border-t border-white/12 flex items-center justify-between gap-3 bg-black/15">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Butterly</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#F4EFE4] text-[#071A4D] text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

interface StoreLocatorModalProps {
  open: boolean;
  onClose: () => void;
  brandName: string;
  theme: TinTheme;
}

export function StoreLocatorModal({
  open,
  onClose,
  brandName,
  theme,
}: StoreLocatorModalProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | StockistStore['region']>('All');

  const filtered =
    regionFilter === 'All'
      ? STOCKIST_STORES
      : STOCKIST_STORES.filter((s) => s.region === regionFilter);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Boutique Stockists"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: theme.ink }}
            className="relative z-10 w-full max-w-2xl rounded-3xl overflow-hidden border border-white/15 shadow-2xl text-white"
          >
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={bakeryCraftImg}
                alt="Hand-piped butter cookies resting on parchment beside cultured butter curls"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close store locator"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-medium text-[#F4EFE4]">
                  Tasting Rooms &amp; Specialty Stockists
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-black mt-0.5">
                  Find {brandName.trim() || 'Butterly'} Near You
                </h2>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {(['All', 'Europe', 'North America', 'Asia'] as const).map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      regionFilter === region
                        ? 'bg-[#F4EFE4] text-[#071A4D]'
                        : 'bg-white/10 text-white/80 hover:bg-white/18'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {filtered.map((store) => (
                  <div
                    key={store.id}
                    className="p-4 rounded-2xl bg-white/8 border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#F4EFE4] shrink-0" />
                        <h3 className="font-bold text-sm text-white">
                          {store.name}
                        </h3>
                      </div>
                      <p className="text-xs text-white/75 mt-1 pl-6">
                        {store.address} · {store.city}
                      </p>
                    </div>
                    <div className="pl-6 sm:pl-0 sm:text-right shrink-0">
                      <p className="text-xs font-medium text-[#F4EFE4]">
                        {store.hours}
                      </p>
                      <p className="text-[11px] text-white/65 mt-0.5">
                        {store.tinsAvailable}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
