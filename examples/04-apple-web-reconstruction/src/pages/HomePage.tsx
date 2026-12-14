import React from 'react';
import { Link } from 'react-router-dom';
import {
  AirPodsPro3Art,
  AppleLogoSvg,
  HolidayGiftBowArt,
  IphoneHeroArt,
  PromoTileArt,
} from '../components/ProductArtwork';
import { EntertainmentGallery } from '../components/EntertainmentGallery';
import { useI18n } from '../i18n/I18nProvider';
import { useBag } from '../store/BagContext';

export const HomePage: React.FC = () => {
  const { t } = useI18n();
  const { addItem } = useBag();

  return (
    <div className="w-full bg-white">
      {/* SECTION A — 3 Full-Width Hero Units (692px desktop, 650px tablet, 500px mobile, 12px vertical gap) */}
      <section className="flex flex-col gap-[12px]">
        {/* Hero Unit 1: iPhone (Light #f5f5f7) */}
        <article className="relative flex min-h-[500px] promomd:min-h-[650px] herolarge:min-h-[692px] w-full flex-col items-center justify-between overflow-hidden bg-apple-surface px-4 pt-11 herolarge:pt-14 pb-6 text-center">
          <div className="max-w-[680px] space-y-1.5">
            <h1 className="font-display text-[36px] promomd:text-[48px] herolarge:text-[56px] font-semibold leading-[1.07] tracking-[-0.005em] text-apple-text">
              {t('hero.iphone.title')}
            </h1>
            <p className="text-[19px] promomd:text-[24px] herolarge:text-[28px] font-normal leading-[1.16] text-apple-text">
              {t('hero.iphone.subhead')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <Link
                to="/iphone"
                className="inline-flex h-[44px] items-center justify-center rounded-[980px] bg-apple-blue px-[22px] text-[17px] font-normal tracking-[-0.022em] text-white hover:bg-apple-blueHover transition-colors"
              >
                {t('cta.learnMore')}
              </Link>
              <Link
                to="/store"
                className="inline-flex h-[44px] items-center justify-center rounded-[980px] border border-apple-link px-[22px] text-[17px] font-normal tracking-[-0.022em] text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.shopIphone')}
              </Link>
            </div>
          </div>

          <div className="mt-4 w-full">
            <IphoneHeroArt />
          </div>
        </article>

        {/* Hero Unit 2: Gifts they'll love. (Dark Holiday 2026 Burgundy/Magenta Theme) */}
        <article
          style={{
            background: 'radial-gradient(circle at 50% 35%, #5b0e2d 0%, #240614 68%, #12030a 100%)',
          }}
          className="relative flex min-h-[500px] promomd:min-h-[650px] herolarge:min-h-[692px] w-full flex-col items-center justify-between overflow-hidden px-4 pt-11 herolarge:pt-14 pb-8 text-center text-white"
        >
          <div className="max-w-[680px] space-y-2">
            <h2 className="font-display text-[36px] promomd:text-[48px] herolarge:text-[56px] font-semibold leading-[1.07] tracking-[-0.005em]">
              {t('hero.gifts.title')}
            </h2>
            <p className="text-[19px] promomd:text-[24px] herolarge:text-[28px] font-normal text-pink-100/95">
              {t('hero.gifts.subhead')}
            </p>
            <div className="pt-3">
              <Link
                to="/store"
                className="inline-flex h-[44px] items-center justify-center rounded-[980px] bg-apple-blue px-[22px] text-[17px] font-normal text-white hover:bg-apple-blueHover transition-colors"
              >
                {t('cta.shopGifts')}
              </Link>
            </div>
          </div>

          <div className="mt-4 w-full">
            <HolidayGiftBowArt sizeClass="h-[240px] sm:h-[320px] herolarge:h-[360px]" />
          </div>
        </article>

        {/* Hero Unit 3: AirPods Pro 3 (Light #f5f5f7) */}
        <article className="relative flex min-h-[500px] promomd:min-h-[650px] herolarge:min-h-[692px] w-full flex-col items-center justify-between overflow-hidden bg-apple-surface px-4 pt-11 herolarge:pt-14 pb-8 text-center">
          <div className="max-w-[680px] space-y-1.5">
            <h2 className="font-display text-[36px] promomd:text-[48px] herolarge:text-[56px] font-semibold leading-[1.07] tracking-[-0.005em] text-apple-text">
              {t('hero.airpods.title')}
            </h2>
            <p className="text-[19px] promomd:text-[24px] herolarge:text-[28px] font-normal leading-[1.16] text-apple-text">
              {t('hero.airpods.subhead')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <Link
                to="/airpods"
                className="inline-flex h-[44px] items-center justify-center rounded-[980px] bg-apple-blue px-[22px] text-[17px] font-normal text-white hover:bg-apple-blueHover transition-colors"
              >
                {t('cta.learnMore')}
              </Link>
              <button
                type="button"
                onClick={() =>
                  addItem({ id: 'airpods-pro-3', name: 'AirPods Pro 3', priceText: '$249.00', priceNum: 249 })
                }
                className="inline-flex h-[44px] items-center justify-center rounded-[980px] border border-apple-link px-[22px] text-[17px] font-normal text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>

          <div className="mt-4 w-full">
            <AirPodsPro3Art />
          </div>
        </article>
      </section>

      {/* SECTION B — 2-Column Promo Bento Grid (12px gutters, 580px desktop / 490px tablet / 500px mobile; 1-col <= 734px) */}
      <section className="grid grid-cols-1 promomd:grid-cols-2 gap-[12px] p-[12px] bg-white">
        {/* Promo 1: iPad */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-apple-surface px-6 pt-12 pb-6 text-center">
          <div className="max-w-[420px] space-y-1.5">
            <h3 className="font-display text-[32px] herolarge:text-[40px] font-semibold leading-[1.1] text-apple-text">
              {t('promo.ipad.title')}
            </h3>
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-apple-text">
              {t('promo.ipad.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2.5">
              <Link
                to="/ipad"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
              <button
                type="button"
                onClick={() => addItem({ id: 'ipad-a16', name: 'iPad (A16)', priceText: '$449.00', priceNum: 449 })}
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] border border-apple-link px-4 text-[14px] text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>
          <PromoTileArt kind="ipad" />
        </article>

        {/* Promo 2: Apple Watch Series 12 (Dark #000000; Watch faces in middle, subhead & CTAs at BOTTOM matching step_38_shot_4 & 5!) */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-black px-6 pt-12 pb-10 text-center text-white">
          <h3 className="flex items-center justify-center gap-1.5 font-display text-[28px] herolarge:text-[32px] font-bold tracking-tight">
            <AppleLogoSvg className="h-6 w-6 mb-0.5" />
            <span>WATCH</span>
            <span className="font-light tracking-wider text-white/90">{t('promo.watch.series')}</span>
          </h3>

          <PromoTileArt kind="watch" />

          <div className="max-w-[380px] space-y-3">
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-white/95">
              {t('promo.watch.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                to="/watch"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
              <button
                type="button"
                onClick={() =>
                  addItem({ id: 'watch-s12', name: 'Apple Watch Series 12', priceText: '$399.00', priceNum: 399 })
                }
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] border border-apple-linkDark px-4 text-[14px] text-apple-linkDark hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>
        </article>

        {/* Promo 3: MacBook Neo */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-apple-surface px-6 pt-12 pb-6 text-center">
          <div className="max-w-[420px] space-y-1.5">
            <h3 className="font-display text-[32px] herolarge:text-[40px] font-semibold leading-[1.1] text-apple-text">
              {t('promo.macbookNeo.title')}
            </h3>
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-apple-text">
              {t('promo.macbookNeo.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2.5">
              <Link
                to="/mac"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
              <button
                type="button"
                onClick={() => addItem({ id: 'macbook-neo', name: 'MacBook Neo', priceText: '$699.00', priceNum: 699 })}
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] border border-apple-link px-4 text-[14px] text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>
          <PromoTileArt kind="macbookNeo" />
        </article>

        {/* Promo 4: Apple HomeView */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-apple-surface px-6 pt-12 pb-6 text-center">
          <div className="max-w-[420px] space-y-1.5">
            <h3 className="flex items-center justify-center gap-1 font-display text-[32px] herolarge:text-[40px] font-semibold leading-[1.1] text-apple-text">
              <AppleLogoSvg className="h-7 w-7 mb-1" />
              <span>{t('promo.homeview.title')}</span>
            </h3>
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-apple-text">
              {t('promo.homeview.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2.5">
              <Link
                to="/home"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
              <button
                type="button"
                onClick={() =>
                  addItem({ id: 'apple-homeview', name: 'Apple HomeView', priceText: '$299.00', priceNum: 299 })
                }
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] border border-apple-link px-4 text-[14px] text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.buy')}
              </button>
            </div>
          </div>
          <PromoTileArt kind="homeview" />
        </article>

        {/* Promo 5: Apple Upgrade */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-apple-surface px-6 pt-12 pb-6 text-center">
          <div className="max-w-[420px] space-y-1.5">
            <h3 className="flex items-center justify-center gap-1 font-display text-[32px] herolarge:text-[40px] font-semibold leading-[1.1] text-apple-text">
              <AppleLogoSvg className="h-7 w-7 mb-1" />
              <span>{t('promo.upgrade.title')}</span>
            </h3>
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-apple-text">
              {t('promo.upgrade.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2.5">
              <Link
                to="/store"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
            </div>
          </div>
          <PromoTileArt kind="upgrade" />
        </article>

        {/* Promo 6: Apple Card */}
        <article className="flex min-h-[500px] promomd:min-h-[490px] herolarge:min-h-[580px] flex-col items-center justify-between overflow-hidden bg-apple-surface px-6 pt-12 pb-6 text-center">
          <div className="max-w-[420px] space-y-1.5">
            <h3 className="flex items-center justify-center gap-1 font-display text-[32px] herolarge:text-[40px] font-semibold leading-[1.1] text-apple-text">
              <AppleLogoSvg className="h-7 w-7 mb-1" />
              <span>{t('promo.card.title')}</span>
            </h3>
            <p className="text-[19px] herolarge:text-[21px] leading-[1.2] text-apple-text">
              {t('promo.card.subhead')}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2.5">
              <Link
                to="/store"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] bg-apple-blue px-4 text-[14px] text-white hover:bg-apple-blueHover"
              >
                {t('cta.learnMore')}
              </Link>
              <Link
                to="/store"
                className="inline-flex h-[36px] items-center justify-center rounded-[980px] border border-apple-link px-4 text-[14px] text-apple-link hover:bg-apple-blue hover:border-apple-blue hover:text-white transition-colors"
              >
                {t('cta.applyNow')}
              </Link>
            </div>
          </div>
          <PromoTileArt kind="card" />
        </article>
      </section>

      {/* SECTION C — Endless Entertainment Carousel & Apple Services Shelf */}
      <EntertainmentGallery />
    </div>
  );
};
