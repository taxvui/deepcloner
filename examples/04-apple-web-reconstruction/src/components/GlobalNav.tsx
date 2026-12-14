import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { AppleLogoSvg } from './ProductArtwork';
import {
  GLOBAL_NAV_ITEMS,
  GlobalNavItem,
  PRODUCT_FAMILIES,
  SEARCH_QUICK_LINKS,
} from '../data/appleSiteData';
import { useI18n } from '../i18n/I18nProvider';
import { useBag } from '../store/BagContext';

export const GlobalNav: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { items: bagItems, totalQty, removeItem, lastAddedToast } = useBag();

  const [activeFlyoutId, setActiveFlyoutId] = useState<string | null>(null);
  const [panelMode, setPanelMode] = useState<'none' | 'search' | 'bag' | 'mobileMenu'>('none');
  const [searchQuery, setSearchQuery] = useState('');

  const activeFlyoutItem: GlobalNavItem | undefined = useMemo(
    () => GLOBAL_NAV_ITEMS.find((it) => it.id === activeFlyoutId && it.flyout),
    [activeFlyoutId]
  );

  const allSearchableProducts = useMemo(() => {
    return Object.values(PRODUCT_FAMILIES).flatMap((fam) =>
      fam.products.map((p) => ({
        name: p.name,
        priceText: p.priceText,
        to: `/${fam.slug}`,
      }))
    );
  }, []);

  const matchedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allSearchableProducts.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [allSearchableProducts, searchQuery]);

  const closeAll = () => {
    setActiveFlyoutId(null);
    setPanelMode('none');
  };

  const curtainOpen = Boolean(activeFlyoutItem) || panelMode !== 'none';

  return (
    <>
      <header
        onMouseLeave={() => {
          setActiveFlyoutId(null);
        }}
        className="sticky top-0 z-50 w-full"
      >
        <nav
          aria-label="Global"
          className={`w-full transition-colors ${
            curtainOpen ? 'bg-[#fafafc]' : 'apple-glass-nav'
          } border-b border-black/[0.06]`}
        >
          {/* Desktop Global Nav (>= 834px: 44px height, 14 centered items matching step_38_shot_3) */}
          <div className="mx-auto hidden navmd:flex h-[44px] max-w-[1024px] items-center justify-between px-5 text-[12px] font-normal text-black/80">
            <Link
              to="/"
              onClick={closeAll}
              aria-label={t('nav.apple')}
              className="flex h-[44px] items-center px-2 text-black/85 hover:text-black transition-colors"
            >
              <AppleLogoSvg className="h-[16px] w-[14px]" />
            </Link>

            {GLOBAL_NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                onMouseEnter={() => {
                  setPanelMode('none');
                  setActiveFlyoutId(item.flyout ? item.id : null);
                }}
                onFocus={() => {
                  if (item.flyout) {
                    setPanelMode('none');
                    setActiveFlyoutId(item.id);
                  }
                }}
                onClick={closeAll}
                className="flex h-[44px] items-center px-2 tracking-[-0.01em] text-black/80 hover:text-black transition-colors whitespace-nowrap"
              >
                {t(item.labelKey)}
              </Link>
            ))}

            <button
              type="button"
              aria-label={t('nav.search.label')}
              onMouseEnter={() => setActiveFlyoutId(null)}
              onClick={() => {
                setActiveFlyoutId(null);
                setPanelMode((m) => (m === 'search' ? 'none' : 'search'));
              }}
              className="flex h-[44px] items-center px-2 text-black/80 hover:text-black transition-colors"
            >
              <Search className="h-[15px] w-[15px]" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              aria-label={t('nav.bag.label')}
              onMouseEnter={() => setActiveFlyoutId(null)}
              onClick={() => {
                setActiveFlyoutId(null);
                setPanelMode((m) => (m === 'bag' ? 'none' : 'bag'));
              }}
              className="relative flex h-[44px] items-center px-2 text-black/80 hover:text-black transition-colors"
            >
              <ShoppingBag className="h-[15px] w-[15px]" strokeWidth={1.8} />
              {totalQty > 0 && (
                <span className="ml-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-apple-text px-1 text-[10px] font-semibold text-white">
                  {totalQty}
                </span>
              )}
            </button>
          </div>

          {/* Compact / Mobile Global Nav (<= 833px: 48px height, Apple left + Search/Bag/Two-line Menu right matching step_54_shot_4) */}
          <div className="flex navmd:hidden h-[48px] items-center justify-between px-4">
            <Link
              to="/"
              onClick={closeAll}
              aria-label={t('nav.apple')}
              className="flex h-10 w-10 items-center justify-start text-black/85"
            >
              <AppleLogoSvg className="h-[18px] w-[16px]" />
            </Link>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={t('nav.search.label')}
                onClick={() => setPanelMode((m) => (m === 'search' ? 'none' : 'search'))}
                className="flex h-11 w-11 items-center justify-center text-black/80"
              >
                <Search className="h-[17px] w-[17px]" strokeWidth={1.7} />
              </button>

              <button
                type="button"
                aria-label={t('nav.bag.label')}
                onClick={() => setPanelMode((m) => (m === 'bag' ? 'none' : 'bag'))}
                className="relative flex h-11 w-11 items-center justify-center text-black/80"
              >
                <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.7} />
                {totalQty > 0 && (
                  <span className="absolute top-2 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-apple-text px-1 text-[10px] font-semibold text-white">
                    {totalQty}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label={panelMode === 'mobileMenu' ? t('nav.close.label') : t('nav.menu.label')}
                onClick={() => setPanelMode((m) => (m === 'mobileMenu' ? 'none' : 'mobileMenu'))}
                className="flex h-11 w-11 items-center justify-center text-black/85"
              >
                {panelMode === 'mobileMenu' ? (
                  <X className="h-5 w-5" strokeWidth={1.8} />
                ) : (
                  <span className="flex flex-col gap-[5px]">
                    <span className="block h-[1.5px] w-[15px] bg-black/85" />
                    <span className="block h-[1.5px] w-[15px] bg-black/85" />
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Desktop Flyout Curtain (matches step_32.png Store/Mac/iPhone flyouts) */}
        {activeFlyoutItem && activeFlyoutItem.flyout && (
          <div className="hidden navmd:block w-full bg-[#fafafc] border-b border-black/[0.08] py-10 shadow-sm">
            <div className="mx-auto flex max-w-[1024px] gap-16 px-7">
              {activeFlyoutItem.flyout.map((col) => (
                <div key={col.heading} className="space-y-3">
                  <p className="text-[12px] font-normal text-apple-secondary">{col.heading}</p>
                  <ul className={col.elevated ? 'space-y-2' : 'space-y-1.5'}>
                    {col.links.map((lnk) => (
                      <li key={lnk.label}>
                        <Link
                          to={lnk.to}
                          onClick={closeAll}
                          className={
                            col.elevated
                              ? 'text-[24px] font-semibold leading-tight text-apple-text hover:text-apple-blue transition-colors'
                              : 'text-[12px] font-semibold text-apple-text/90 hover:text-apple-blue transition-colors'
                          }
                        >
                          {lnk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Curtain (matches step_27_shot_2_search_open.png) */}
        {panelMode === 'search' && (
          <div className="w-full bg-[#fafafc] border-b border-black/[0.08] py-8 px-6 shadow-sm">
            <div className="mx-auto max-w-[680px] space-y-6">
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-apple-secondary shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('nav.search.label')}
                  aria-label={t('nav.search.label')}
                  className="w-full bg-transparent text-[22px] font-semibold text-apple-text outline-none placeholder:text-apple-tertiary"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t('nav.close.label')}
                    className="text-apple-secondary hover:text-apple-text"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {matchedProducts.length > 0 ? (
                <div className="space-y-2">
                  {matchedProducts.map((mp) => (
                    <button
                      key={mp.name}
                      type="button"
                      onClick={() => {
                        navigate(mp.to);
                        closeAll();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-apple-surface"
                    >
                      <span className="text-[14px] font-semibold text-apple-text">{mp.name}</span>
                      <span className="text-[12px] text-apple-secondary">{mp.priceText}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-[12px] text-apple-secondary">{t('nav.search.quickLinks')}</p>
                  <ul className="space-y-1.5">
                    {SEARCH_QUICK_LINKS.map((ql) => (
                      <li key={ql.label}>
                        <Link
                          to={ql.to}
                          onClick={closeAll}
                          className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] font-medium text-apple-text hover:bg-apple-surface hover:text-apple-blue"
                        >
                          <ArrowRight className="h-3.5 w-3.5 text-apple-secondary" />
                          {ql.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Shopping Bag Curtain (matches step_27_shot_3_bag_open.png) */}
        {panelMode === 'bag' && (
          <div className="w-full bg-[#fafafc] border-b border-black/[0.08] py-8 px-6 shadow-sm">
            <div className="mx-auto max-w-[680px] space-y-5">
              {bagItems.length === 0 ? (
                <div className="space-y-2">
                  <h2 className="text-[24px] font-semibold text-apple-text">{t('nav.bag.empty')}</h2>
                  <p className="text-[13px] text-apple-secondary">{t('nav.bag.signInPrompt')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[22px] font-semibold text-apple-text">
                      {t('nav.bag.label')} ({totalQty})
                    </h2>
                    <Link
                      to="/store"
                      onClick={closeAll}
                      className="rounded-full bg-apple-blue px-4 py-1.5 text-[13px] font-medium text-white hover:bg-apple-blueHover"
                    >
                      {t('nav.bag.reviewBag')}
                    </Link>
                  </div>
                  <div className="divide-y divide-apple-border/60">
                    {bagItems.map((bi) => (
                      <div key={bi.id} className="flex items-center justify-between py-2.5 text-[14px]">
                        <div>
                          <p className="font-semibold text-apple-text">
                            {bi.name} {bi.qty > 1 ? `× ${bi.qty}` : ''}
                          </p>
                          <p className="text-[12px] text-apple-secondary">{bi.priceText}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(bi.id)}
                          aria-label={`${t('nav.bag.remove')} ${bi.name}`}
                          className="rounded-full p-1.5 text-apple-secondary hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-apple-border/70 pt-4 space-y-2">
                <p className="text-[12px] text-apple-secondary">{t('nav.bag.myProfile')}</p>
                <ul className="space-y-1.5 text-[13px] font-medium text-apple-text">
                  <li>
                    <Link to="/store" onClick={closeAll} className="hover:text-apple-blue">
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link to="/store" onClick={closeAll} className="hover:text-apple-blue">
                      Your Saves
                    </Link>
                  </li>
                  <li>
                    <Link to="/support" onClick={closeAll} className="hover:text-apple-blue">
                      Account
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Full-Screen Hamburger Curtain (matches step_54_shot_5_resp_hp_390x844_nav_curtain.png) */}
        {panelMode === 'mobileMenu' && (
          <div className="navmd:hidden fixed inset-x-0 top-[48px] bottom-0 z-50 overflow-y-auto bg-[#fafafc] px-8 py-6">
            <ul className="space-y-3">
              {GLOBAL_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    onClick={closeAll}
                    className="block text-[26px] font-semibold tracking-tight text-apple-text hover:text-apple-blue"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Blurred Background Curtain Scrim when a desktop flyout/search/bag is open */}
      {curtainOpen && panelMode !== 'mobileMenu' && (
        <div
          onClick={closeAll}
          aria-hidden="true"
          className="fixed inset-0 z-40 apple-curtain-scrim transition-opacity"
        />
      )}

      {/* Subtle Bag Confirmation Toast */}
      {lastAddedToast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-apple-text px-5 py-2.5 text-[13px] font-medium text-white shadow-lg">
          {t('cta.addedToBag')}: {lastAddedToast}
        </div>
      )}
    </>
  );
};
