'use client';

import type { RefObject } from 'react';
import { LOOKS, PRODUCTS_BY_NAME } from '@/lib/tarrow-data';
import { PlusIcon } from './TarrowIcons';

interface TarrowPanelProps {
  lookIndex: number;
  onAddToBag: () => void;
  panelRef: RefObject<HTMLElement | null>;
  scrollRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  listRef: RefObject<HTMLDivElement | null>;
  headingSpanRef: RefObject<HTMLSpanElement | null>;
  countRef: RefObject<HTMLSpanElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  thumbRef: RefObject<HTMLDivElement | null>;
  onPanelMouseEnter: () => void;
  onPanelMouseLeave: () => void;
  onPanelTouchActivity: () => void;
  onTrackPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onTrackPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onTrackPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
}

export function TarrowPanel({
  lookIndex,
  onAddToBag,
  panelRef,
  scrollRef,
  contentRef,
  listRef,
  headingSpanRef,
  countRef,
  trackRef,
  thumbRef,
  onPanelMouseEnter,
  onPanelMouseLeave,
  onPanelTouchActivity,
  onTrackPointerDown,
  onTrackPointerMove,
  onTrackPointerUp,
}: TarrowPanelProps) {
  const look = LOOKS[lookIndex];
  const pieceCount = look.pieces.length;

  return (
    <aside
      ref={panelRef}
      className="tarrow-panel"
      aria-label="The full kit"
      onMouseEnter={onPanelMouseEnter}
      onMouseMove={onPanelMouseEnter}
      onMouseLeave={onPanelMouseLeave}
      onTouchStart={onPanelTouchActivity}
      onTouchMove={onPanelTouchActivity}
      onTouchEnd={onPanelTouchActivity}
    >
      <div
        ref={scrollRef}
        className="tarrow-panel-scroll"
        tabIndex={0}
        data-testid="panel-scroll"
      >
        <div ref={contentRef} className="tarrow-panel-content">
          <div className="tarrow-panel-head">
            <h2 className="tarrow-panel-title tarrow-line-clip">
              <span
                ref={headingSpanRef}
                className="tarrow-line-inner"
                data-intro-anim="4"
              >
                The full kit
              </span>
            </h2>
            <span
              ref={countRef}
              className="tarrow-piece-count"
              data-intro-anim="5"
              data-testid="piece-count"
            >
              {pieceCount} PIECES
            </span>
          </div>

          <div
            ref={listRef}
            className="tarrow-card-list"
            data-testid="product-list"
          >
            {look.pieces.map((pieceName) => {
              const product = PRODUCTS_BY_NAME[pieceName];
              return (
                <article
                  key={`${look.index}-${product.name}`}
                  className="tarrow-card"
                >
                  <div className="tarrow-card-media">
                    <div className="tarrow-pack-box">
                      <div
                        className="tarrow-pack-area"
                        data-pack-area={product.name}
                      >
                        <div
                          className="tarrow-pack-sprite"
                          data-pack-sprite={product.name}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="tarrow-plus-btn"
                      aria-label={`Add ${product.name} to bag`}
                      onClick={onAddToBag}
                    >
                      <PlusIcon />
                    </button>
                  </div>
                  <div className="tarrow-card-info">
                    <h3 className="tarrow-card-name">{product.name}</h3>
                    <p className="tarrow-card-desc">{product.description}</p>
                    <p className="tarrow-card-price">${product.price}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="tarrow-sb-track"
        aria-hidden="true"
        data-testid="scrollbar-track"
        onPointerDown={onTrackPointerDown}
        onPointerMove={onTrackPointerMove}
        onPointerUp={onTrackPointerUp}
        onPointerCancel={onTrackPointerUp}
      >
        <div
          ref={thumbRef}
          className="tarrow-sb-thumb"
          data-testid="scrollbar-thumb"
        />
      </div>
    </aside>
  );
}
