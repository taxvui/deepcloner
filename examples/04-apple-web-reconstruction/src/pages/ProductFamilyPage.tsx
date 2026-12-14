import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Glasses,
  Headphones,
  Home,
  Laptop,
  Layers,
  Smartphone,
  Sparkles,
  Tablet,
  Watch,
  X,
} from 'lucide-react';
import {
  AirPodsPro3Art,
  IphoneHeroArt,
  PromoTileArt,
} from '../components/ProductArtwork';
import { LineupProduct, PRODUCT_FAMILIES, ProductFamilyConfig } from '../data/appleSiteData';
import { useI18n } from '../i18n/I18nProvider';
import { useBag } from '../store/BagContext';

const EXTRA_FAMILIES: Record<string, ProductFamilyConfig> = {
  vision: {
    slug: 'apple-vision-pro',
    title: 'Apple Vision Pro',
    ribbon: 'Book a free personal Apple Vision Pro demo at your local Apple Store.',
    chapterItems: [
      { label: 'Overview' },
      { label: 'Guided Tour' },
      { label: 'Tech Specs' },
      { label: 'visionOS' },
      { label: 'Accessories' },
    ],
    heroHeadline: 'Apple Vision Pro',
    heroSubhead: 'Welcome to the era of spatial computing.',
    heroDark: true,
    products: [
      {
        id: 'vision-pro-256',
        name: 'Apple Vision Pro',
        tagline: 'Seamlessly blends digital content with your physical space.',
        priceText: 'From $3499 or $291.58/mo. for 12 mo.',
        priceNum: 3499,
        swatches: ['#e2e8f0'],
        accentBg: '#e2e8f0',
        specs: ['Micro-OLED 23M-pixel display system', 'M2 & R1 dual-chip design', 'Spatial Audio pods'],
      },
    ],
  },
  home: {
    slug: 'home',
    title: 'Home',
    ribbon: 'Smart, private, and effortless control across every room.',
    chapterItems: [
      { label: 'Apple HomeView', isNew: true },
      { label: 'HomePod' },
      { label: 'HomePod mini 2', isNew: true },
      { label: 'Apple TV 4K' },
      { label: 'Home app' },
    ],
    heroHeadline: 'Apple HomeView',
    heroSubhead: 'Designed for life at home.',
    products: [
      {
        id: 'apple-homeview-hub',
        name: 'Apple HomeView',
        badge: 'New',
        tagline: 'Command your smart home, FaceTime, and Apple Music on a magnetic acoustic stand.',
        priceText: '$299.00',
        priceNum: 299,
        swatches: ['#f8fafc', '#18181b'],
        accentBg: '#ffedd5',
        specs: ['Square Retina touch display', 'Room-filling speaker base', 'StandBy & Apple Intelligence'],
      },
      {
        id: 'homepod-mini-2',
        name: 'HomePod mini 2',
        badge: 'New',
        tagline: 'Surprising sound for its size with Thread smart-home border routing.',
        priceText: '$149.00',
        priceNum: 149,
        swatches: ['#1e293b', '#3b82f6', '#f97316', '#facc15', '#f8fafc'],
        accentBg: '#dbeafe',
        specs: ['360-degree rich acoustic waveguide', 'Intercom across rooms', 'Temperature & humidity sensor'],
      },
      {
        id: 'apple-tv-4k',
        name: 'Apple TV 4K',
        tagline: 'The Apple experience you love on the biggest screen in your home.',
        priceText: 'From $299 or $49.83/mo. for 6 mo.',
        priceNum: 299,
        swatches: ['#18181b'],
        accentBg: '#f1f5f9',
        specs: ['4K Dolby Vision & HDR10+', 'Dolby Atmos Spatial Audio', 'Siri Remote with USB-C'],
      },
    ],
  },
  entertainment: {
    slug: 'entertainment',
    title: 'Entertainment',
    ribbon: 'Bundle up to six Apple services in one easy subscription with Apple One.',
    chapterItems: [
      { label: 'Apple One' },
      { label: 'Apple TV+' },
      { label: 'Apple Music' },
      { label: 'Apple Arcade' },
      { label: 'Apple Fitness+' },
      { label: 'Apple Podcasts' },
    ],
    heroHeadline: 'Apple One',
    heroSubhead: 'The best of Apple. All in one.',
    heroDark: true,
    products: [
      {
        id: 'apple-tv-sub',
        name: 'Apple TV+',
        tagline: 'Stream award-winning Apple Originals every month, ad-free.',
        priceText: '$9.99/mo. after free trial',
        priceNum: 10,
        swatches: ['#18181b'],
        accentBg: '#e2e8f0',
        specs: ['4K HDR & Spatial Audio', 'Share with up to 5 family members', 'Download & watch offline'],
      },
      {
        id: 'apple-music-sub',
        name: 'Apple Music',
        tagline: 'Over 100 million songs and 30,000 playlists in Spatial Audio.',
        priceText: '$10.99/mo. after free trial',
        priceNum: 11,
        swatches: ['#f43f5e'],
        accentBg: '#ffe4e6',
        specs: ['Dolby Atmos & Lossless Audio', 'Apple Music Sing real-time lyrics', 'Offline downloads'],
      },
    ],
  },
};

export const ProductFamilyPage: React.FC<{ familyKey: string }> = ({ familyKey }) => {
  const { t } = useI18n();
  const { addItem } = useBag();
  const config = PRODUCT_FAMILIES[familyKey] ?? EXTRA_FAMILIES[familyKey] ?? PRODUCT_FAMILIES.iphone;

  const [selectedTab, setSelectedTab] = useState<string>('All products');
  const [selectedProductModal, setSelectedProductModal] = useState<LineupProduct | null>(null);

  const visibleProducts = config.products.filter((p) => {
    if (!config.tabs || selectedTab === 'All products') return true;
    return p.categoryTab === selectedTab;
  });

  return (
    <div className="min-h-screen w-full bg-white pb-16">
      {/* Apple Upgrade / Music Offer Ribbon */}
      <div className="w-full bg-apple-surface py-3 px-4 text-center text-[13px] text-apple-text">
        <span>{config.ribbon} </span>
        <Link to="/store" className="text-apple-link hover:underline">
          {t('cta.learnMore')} ›
        </Link>
      </div>

      {/* Family Title + Chapter Navigation (matches step_50_shot_3_route_iphone_top & step_48_shot_2_route_mac_top) */}
      <section className="mx-auto max-w-[1160px] px-5 pt-10 pb-6">
        <h1 className="font-display text-[48px] sm:text-[64px] font-bold tracking-tight text-apple-text">
          {config.title}
        </h1>

        <div className="mt-6 flex items-start gap-7 overflow-x-auto pb-2 no-scrollbar">
          {config.chapterItems.map((ch) => {
            const ChapterIcon =
              familyKey === 'mac'
                ? Laptop
                : familyKey === 'ipad'
                  ? Tablet
                  : familyKey === 'watch'
                    ? Watch
                    : familyKey === 'airpods'
                      ? Headphones
                      : familyKey === 'vision'
                        ? Glasses
                        : familyKey === 'home'
                          ? Home
                          : familyKey === 'entertainment'
                            ? Sparkles
                            : ch.label === 'Compare'
                              ? Layers
                              : Smartphone;
            return (
              <button
                key={ch.label}
                type="button"
                onClick={() => {
                  const el = document.getElementById('explore-lineup');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex shrink-0 flex-col items-center gap-1.5 text-center"
              >
                <div className="flex h-12 w-14 items-center justify-center rounded-xl text-apple-text group-hover:text-apple-blue transition-colors">
                  <ChapterIcon className="h-7 w-7 stroke-[1.4]" />
                </div>
                <span className="text-[12px] font-normal text-apple-text group-hover:text-apple-blue">
                  {ch.label}
                </span>
                {ch.isNew && <span className="text-[10px] font-semibold text-amber-700">New</span>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Hero Banner */}
      <section className="mx-auto max-w-[1220px] px-4 sm:px-6 pb-12">
        <div
          className={`flex min-h-[360px] sm:min-h-[420px] flex-col justify-between rounded-[28px] p-8 sm:p-12 ${
            config.heroDark ? 'bg-slate-950 text-white' : 'bg-apple-surface text-apple-text'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-[36px] sm:text-[48px] font-bold tracking-tight">
                {config.heroHeadline}
              </h2>
              <p className={`mt-1 text-[20px] sm:text-[24px] ${config.heroDark ? 'text-slate-300' : 'text-apple-secondary'}`}>
                {config.heroSubhead}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedProductModal(config.products[0])}
                className="rounded-full bg-apple-blue px-5 py-2.5 text-[15px] font-medium text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </button>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: config.products[0].id,
                    name: config.products[0].name,
                    priceText: config.products[0].priceText,
                    priceNum: config.products[0].priceNum,
                  })
                }
                className={`rounded-full border px-5 py-2.5 text-[15px] font-medium transition-colors ${
                  config.heroDark
                    ? 'border-apple-linkDark text-apple-linkDark hover:bg-apple-blue hover:border-apple-blue hover:text-white'
                    : 'border-apple-link text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white'
                }`}
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center">
            {familyKey === 'iphone' && <IphoneHeroArt />}
            {familyKey === 'mac' && <PromoTileArt kind="macbookNeo" />}
            {familyKey === 'ipad' && <PromoTileArt kind="ipad" />}
            {familyKey === 'watch' && <PromoTileArt kind="watch" />}
            {familyKey === 'airpods' && <AirPodsPro3Art />}
            {familyKey === 'home' && <PromoTileArt kind="homeview" />}
            {!['iphone', 'mac', 'ipad', 'watch', 'airpods', 'home'].includes(familyKey) && (
              <PromoTileArt kind="upgrade" />
            )}
          </div>
        </div>
      </section>

      {/* "Explore the lineup." Section */}
      <section id="explore-lineup" className="w-full bg-apple-surface py-14 px-5">
        <div className="mx-auto max-w-[1160px] space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-display text-[34px] sm:text-[44px] font-bold tracking-tight text-apple-text">
              {t('family.exploreLineup')}
            </h2>
            <Link to="/store" className="text-[15px] font-medium text-apple-link hover:underline">
              {t('family.compareAll')} ›
            </Link>
          </div>

          {/* Optional Mac 4-Tab Switcher: All products | Laptops | Desktops | Displays */}
          {config.tabs && (
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-black/[0.06] p-1">
              {config.tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedTab(tab)}
                  className={`rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors ${
                    selectedTab === tab
                      ? 'bg-apple-text text-white'
                      : 'text-apple-text/80 hover:text-apple-text'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Product Comparison Cards */}
          <div className="grid grid-cols-1 promomd:grid-cols-2 herolarge:grid-cols-3 gap-6">
            {visibleProducts.map((prod) => (
              <article
                key={prod.id}
                className="flex flex-col justify-between rounded-[24px] bg-white p-7 shadow-sm border border-black/[0.04]"
              >
                <div>
                  <div
                    style={{ backgroundColor: prod.accentBg }}
                    className="flex h-44 items-center justify-center rounded-2xl p-4 text-center"
                  >
                    <span className="font-display text-[22px] font-bold text-apple-text">
                      {prod.name}
                    </span>
                  </div>

                  {/* Finish Color Swatches */}
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {prod.swatches.map((hex, i) => (
                      <span
                        key={i}
                        style={{ backgroundColor: hex }}
                        className="h-3 w-3 rounded-full border border-black/20"
                      />
                    ))}
                  </div>

                  <div className="mt-4 text-center space-y-1.5">
                    {prod.badge && (
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                        {prod.badge}
                      </p>
                    )}
                    <h3 className="font-display text-[24px] font-bold text-apple-text">{prod.name}</h3>
                    <p className="text-[14px] text-apple-secondary leading-relaxed">{prod.tagline}</p>
                    <p className="pt-2 text-[15px] font-semibold text-apple-text">{prod.priceText}</p>
                    {prod.leaseText && (
                      <p className="text-[12px] text-apple-secondary">{prod.leaseText}</p>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(prod)}
                      className="rounded-full bg-apple-blue px-4 py-2 text-[14px] font-medium text-white hover:bg-apple-blueHover"
                    >
                      {t('cta.learnMore')}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: prod.id,
                          name: prod.name,
                          priceText: prod.priceText,
                          priceNum: prod.priceNum,
                        })
                      }
                      className="rounded-full border border-apple-link px-4 py-2 text-[14px] font-medium text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
                    >
                      {t('cta.buy')}
                    </button>
                  </div>

                  <ul className="border-t border-apple-border/60 pt-4 space-y-2 text-center text-[12.5px] text-apple-secondary">
                    {prod.specs.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Spec Modal */}
      {selectedProductModal && (
        <div
          onClick={() => setSelectedProductModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProductModal.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[24px] bg-white p-7 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[24px] font-bold text-apple-text">
                {selectedProductModal.name}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedProductModal(null)}
                aria-label={t('nav.close.label')}
                className="rounded-full bg-apple-surface p-2 text-apple-secondary hover:text-apple-text"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-[15px] text-apple-secondary">{selectedProductModal.tagline}</p>
            <p className="text-[16px] font-semibold text-apple-text">{selectedProductModal.priceText}</p>
            <ul className="space-y-2 rounded-2xl bg-apple-surface p-4 text-[13.5px] text-apple-text">
              {selectedProductModal.specs.map((sp) => (
                <li key={sp}>• {sp}</li>
              ))}
            </ul>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  addItem({
                    id: selectedProductModal.id,
                    name: selectedProductModal.name,
                    priceText: selectedProductModal.priceText,
                    priceNum: selectedProductModal.priceNum,
                  });
                  setSelectedProductModal(null);
                }}
                className="rounded-full bg-apple-blue px-5 py-2 text-[14px] font-medium text-white hover:bg-apple-blueHover"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
