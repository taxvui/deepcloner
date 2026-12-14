import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { AppleLogoSvg } from './ProductArtwork';
import { SERVICES_SHELF_CARDS, TV_CAROUSEL_SLIDES } from '../data/appleSiteData';
import { useI18n } from '../i18n/I18nProvider';

export const EntertainmentGallery: React.FC = () => {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TV_CAROUSEL_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const activeSlide = TV_CAROUSEL_SLIDES[activeIndex];
  const prevSlide =
    TV_CAROUSEL_SLIDES[(activeIndex - 1 + TV_CAROUSEL_SLIDES.length) % TV_CAROUSEL_SLIDES.length];
  const nextSlide = TV_CAROUSEL_SLIDES[(activeIndex + 1) % TV_CAROUSEL_SLIDES.length];

  return (
    <section
      aria-label={t('gallery.heading')}
      className="w-full overflow-hidden bg-white pt-10 pb-8 space-y-4"
    >
      <h2 className="px-4 text-center font-display text-[32px] sm:text-[44px] herolarge:text-[52px] font-bold tracking-[-0.015em] text-apple-text">
        {t('gallery.heading')}
      </h2>

      {/* Upper Apple TV+ Widescreen Carousel with Adjacent Peeking Slides (matches step_38_shot_7) */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 navmd:grid-cols-[120px_minmax(0,1fr)_120px] gap-3 px-3 navmd:px-0">
        {/* Left Peeking Slide */}
        <button
          type="button"
          onClick={() =>
            setActiveIndex((activeIndex - 1 + TV_CAROUSEL_SLIDES.length) % TV_CAROUSEL_SLIDES.length)
          }
          aria-label={prevSlide.title}
          style={{ background: prevSlide.bgGradient }}
          className="hidden navmd:flex h-[460px] items-end justify-end overflow-hidden rounded-r-[4px] p-6 opacity-75 hover:opacity-95 transition-opacity"
        >
          <span className="text-lg font-bold text-white/80 truncate">{prevSlide.title}</span>
        </button>

        {/* Center Active Feature Slide */}
        <div
          style={{ background: activeSlide.bgGradient }}
          className="relative flex h-[340px] sm:h-[420px] navmd:h-[460px] flex-col justify-between overflow-hidden rounded-[6px] navmd:rounded-[4px] p-6 sm:p-10 text-white"
        >
          <div className="flex items-center justify-end gap-0.5">
            <AppleLogoSvg className="h-[17px] w-[15px] text-white/95 mb-0.5" />
            <span className="text-[19px] font-semibold tracking-tight text-white/95">tv</span>
          </div>

          <div className="my-auto flex items-center justify-center text-center">
            <span className={activeSlide.titleStyle}>{activeSlide.title}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <Link
              to="/entertainment"
              className="inline-flex h-[40px] w-fit items-center justify-center rounded-full bg-white px-5 text-[14px] font-semibold text-apple-text hover:bg-white/90 transition-colors"
            >
              {t('cta.streamNow')}
            </Link>
            <p className="text-[15px] sm:text-[17px] text-white/95">
              <strong className="font-semibold">{activeSlide.genre}</strong>
              <span className="mx-1.5">•</span>
              <span>{activeSlide.tagline}</span>
            </p>
          </div>
        </div>

        {/* Right Peeking Slide */}
        <button
          type="button"
          onClick={() => setActiveIndex((activeIndex + 1) % TV_CAROUSEL_SLIDES.length)}
          aria-label={nextSlide.title}
          style={{ background: nextSlide.bgGradient }}
          className="hidden navmd:flex h-[460px] items-end justify-start overflow-hidden rounded-l-[4px] p-6 opacity-75 hover:opacity-95 transition-opacity"
        >
          <span className="text-lg font-bold text-white/80 truncate">{nextSlide.title}</span>
        </button>
      </div>

      {/* Lower Apple Services Horizontal Shelf (Fitness+, Music, Arcade) */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-2 navmd:grid-cols-3 xl:grid-cols-5 gap-3 px-3">
        {SERVICES_SHELF_CARDS.map((card) => (
          <div
            key={card.id}
            style={{ background: card.bg }}
            className="flex h-[196px] flex-col justify-between rounded-[6px] p-5 text-white"
          >
            <div className="flex items-center justify-end gap-0.5">
              <AppleLogoSvg className="h-3.5 w-3.5 text-white/95 mb-0.5" />
              <span className="text-[14px] font-semibold text-white/95">
                {card.service.replace('\uF8FF', '')}
              </span>
            </div>
            <div className="flex items-end justify-between gap-2">
              <p className="text-[14px] font-semibold leading-snug max-w-[60%]">{card.title}</p>
              <Link
                to="/entertainment"
                className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-apple-text hover:bg-white/90"
              >
                {t(card.ctaKey)}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Tablist Indicators + Play/Pause Button */}
      <div className="mx-auto flex max-w-[1024px] items-center justify-center gap-4 px-4 pt-2">
        <div role="tablist" aria-label={t('gallery.heading')} className="flex items-center gap-2.5">
          {TV_CAROUSEL_SLIDES.map((sl, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={sl.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Item ${idx + 1}: ${sl.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  active ? 'w-7 bg-apple-text' : 'w-2 bg-black/25 hover:bg-black/45'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          aria-label={autoPlay ? t('gallery.pause') : t('gallery.play')}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-apple-surface text-apple-text hover:bg-apple-border/60 transition-colors"
        >
          {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current ml-0.5" />}
        </button>
      </div>
    </section>
  );
};
