import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Glasses,
  Headphones,
  Home,
  Laptop,
  Package,
  Smartphone,
  Sparkles,
  Tablet,
  Tag,
  Watch,
} from 'lucide-react';
import {
  AirPodsPro3Art,
  HolidayGiftBowArt,
  IphoneHeroArt,
  PromoTileArt,
} from '../components/ProductArtwork';
import { STORE_LATEST_CARDS } from '../data/appleSiteData';
import { useI18n } from '../i18n/I18nProvider';
import { useBag } from '../store/BagContext';

const STORE_CATEGORIES = [
  { label: 'Mac', to: '/mac', color: '#e0f2fe', icon: Laptop },
  { label: 'iPhone', to: '/iphone', color: '#fce7f3', icon: Smartphone },
  { label: 'iPad', to: '/ipad', color: '#e0e7ff', icon: Tablet },
  { label: 'Apple Watch', to: '/watch', color: '#dcfce7', icon: Watch },
  { label: 'Apple Vision Pro', to: '/apple-vision-pro', color: '#f1f5f9', icon: Glasses },
  { label: 'Home', to: '/home', color: '#ffedd5', icon: Home },
  { label: 'AirPods', to: '/airpods', color: '#f3e8ff', icon: Headphones },
  { label: 'AirTag', to: '/accessories', color: '#fef9c3', icon: Tag },
  { label: 'Accessories', to: '/accessories', color: '#ffe4e6', icon: Package },
];

export const StorePage: React.FC<{ isAccessories?: boolean }> = ({ isAccessories = false }) => {
  const { t } = useI18n();
  const { addItem } = useBag();

  return (
    <div className="min-h-screen w-full bg-apple-surface pb-16">
      {/* Top Apple Upgrade Ribbon (matches step_46_shot_1_route_store_top.png) */}
      <div className="w-full bg-white py-3 px-4 text-center text-[13px] text-apple-text border-b border-black/[0.06]">
        <span>{t('store.ribbon')} </span>
        <Link to="/store" className="text-apple-link hover:underline">
          {t('cta.learnMore')} ›
        </Link>
      </div>

      {/* Store Holiday Hero Header */}
      <section className="mx-auto max-w-[1160px] px-5 pt-12 pb-8">
        <div className="flex flex-col navmd:flex-row navmd:items-center justify-between gap-6">
          <h1 className="font-display text-[44px] sm:text-[56px] font-bold tracking-tight text-apple-holiday">
            {isAccessories ? t('nav.accessories') : t('store.title')}
          </h1>

          <div className="hidden navmd:block">
            <HolidayGiftBowArt sizeClass="h-[104px] w-auto" />
          </div>

          <div className="navmd:text-right space-y-1.5">
            <p className="font-display text-[21px] sm:text-[24px] font-semibold leading-snug text-apple-holiday">
              {t('store.subhead')}
            </p>
            <div className="flex flex-col navmd:items-end gap-0.5 text-[13px] text-apple-link">
              <Link to="/support" className="inline-flex items-center gap-0.5 hover:underline">
                {t('store.specialist')} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/support" className="inline-flex items-center gap-0.5 hover:underline">
                {t('store.findStore')} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 9-Card Product Category Ribbon */}
        <div className="mt-10 flex items-center gap-5 overflow-x-auto pb-3 no-scrollbar">
          {STORE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.label}
                to={cat.to}
                className="group flex shrink-0 flex-col items-center gap-2.5 text-center"
              >
                <div
                  style={{ backgroundColor: cat.color }}
                  className="flex h-[74px] w-[112px] items-center justify-center rounded-2xl border border-black/[0.05] shadow-sm group-hover:scale-105 transition-transform text-apple-text"
                >
                  <Icon className="h-8 w-8 stroke-[1.6]" />
                </div>
                <span className="text-[13px] font-semibold text-apple-text group-hover:underline">
                  {cat.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* "The latest. Wonderful and colorful choices." Shelf */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 space-y-5">
        <h2 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-tight">
          <span className="text-apple-holiday">{t('store.latestTitle')} </span>
          <span className="text-apple-secondary">{t('store.latestSub')}</span>
        </h2>

        <div className="grid grid-cols-1 promomd:grid-cols-2 herolarge:grid-cols-3 gap-5">
          {STORE_LATEST_CARDS.map((card) => (
            <div
              key={card.id}
              style={{ backgroundColor: card.bg }}
              className="flex min-h-[340px] flex-col justify-between rounded-[24px] p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-wider uppercase text-apple-text/75">
                  {card.eyebrow}
                </p>
                <h3 className="font-display text-[26px] font-bold text-apple-text leading-tight">
                  {card.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-apple-text/80">{card.pricing}</p>
              </div>

              <div className="my-4 flex h-36 items-center justify-center overflow-hidden">
                {card.to === '/iphone' && <IphoneHeroArt />}
                {card.to === '/watch' && <PromoTileArt kind="watch" />}
                {card.to === '/mac' && <PromoTileArt kind="macbookNeo" />}
                {card.to === '/home' && <PromoTileArt kind="homeview" />}
                {!['/iphone', '/watch', '/mac', '/home'].includes(card.to) && <AirPodsPro3Art />}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Link
                  to={card.to}
                  className="rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-apple-text hover:bg-white"
                >
                  {t('cta.learnMore')}
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: card.id,
                      name: card.title,
                      priceText: `$${card.priceNum}`,
                      priceNum: card.priceNum,
                    })
                  }
                  className="rounded-full bg-apple-blue px-4 py-2 text-[13px] font-semibold text-white hover:bg-apple-blueHover"
                >
                  {t('cta.buy')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Store Quick Links */}
        <div className="pt-8 space-y-3">
          <h3 className="font-display text-[22px] font-semibold text-apple-text">
            {t('store.quickLinks')}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {['Find a Store', 'Order Status', 'Shopping Help', 'Returns', 'Your Saves'].map((ql) => (
              <Link
                key={ql}
                to="/support"
                className="rounded-full border border-apple-border bg-white px-4 py-2 text-[13px] font-medium text-apple-text hover:bg-apple-text hover:text-white transition-colors"
              >
                {ql}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
