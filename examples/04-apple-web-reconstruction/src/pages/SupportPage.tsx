import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CreditCard,
  Glasses,
  Headphones,
  Home,
  KeyRound,
  Laptop,
  Search,
  Smartphone,
  Tablet,
  Watch,
} from 'lucide-react';
import { AppleLogoSvg } from '../components/ProductArtwork';
import { useI18n } from '../i18n/I18nProvider';

const SUPPORT_PRODUCTS = [
  { label: 'iPhone', to: '/iphone', icon: Smartphone },
  { label: 'Mac', to: '/mac', icon: Laptop },
  { label: 'iPad', to: '/ipad', icon: Tablet },
  { label: 'Watch', to: '/watch', icon: Watch },
  { label: 'Vision', to: '/apple-vision-pro', icon: Glasses },
  { label: 'AirPods', to: '/airpods', icon: Headphones },
  { label: 'Home', to: '/home', icon: Home },
];

const SUPPORT_TOPICS = [
  {
    title: 'Handled with AppleCare',
    body: 'Every Apple product comes with limited warranty coverage and up to 90 days of complimentary technical support.',
  },
  {
    title: 'Apple Repair and Service',
    body: 'Start a repair request online or book a Genius Bar reservation with certified Apple technicians.',
  },
  {
    title: 'Designing for longevity',
    body: 'Learn how software updates, durable materials, and genuine parts extend the life of your Apple devices.',
  },
  {
    title: 'Beware of counterfeit parts',
    body: 'Counterfeit power adapters and third-party displays may not meet Apple safety and calibration standards.',
  },
];

export const SupportPage: React.FC = () => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');

  const filteredTopics = SUPPORT_TOPICS.filter(
    (tp) =>
      !query.trim() ||
      tp.title.toLowerCase().includes(query.toLowerCase()) ||
      tp.body.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-white pb-16">
      {/* Hero matching step_52_shot_5_route_support_top.png */}
      <section className="mx-auto max-w-[980px] px-5 pt-14 pb-10 text-center space-y-5">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#1a8cff] text-white shadow-sm">
          <AppleLogoSvg className="h-9 w-9" />
        </div>

        <h1 className="font-display text-[40px] sm:text-[52px] font-bold tracking-tight text-apple-text">
          {t('support.title')}
        </h1>
        <p className="text-[20px] text-apple-text">{t('support.subhead')}</p>

        {/* 7 Product Tile Icons */}
        <div className="grid grid-cols-3 sm:grid-cols-7 gap-6 pt-6">
          {SUPPORT_PRODUCTS.map((sp) => {
            const Icon = sp.icon;
            return (
              <Link
                key={sp.label}
                to={sp.to}
                className="group flex flex-col items-center gap-2.5 text-apple-text hover:text-apple-blue"
              >
                <Icon className="h-10 w-10 stroke-[1.5]" />
                <span className="text-[14px] font-normal group-hover:underline">{sp.label}</span>
              </Link>
            );
          })}
        </div>

        {/* 3 Quick Action Cards */}
        <div className="grid grid-cols-1 promomd:grid-cols-3 gap-5 pt-6">
          <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-apple-surface p-7 shadow-sm">
            <KeyRound className="h-7 w-7 text-apple-blue" />
            <span className="text-[15px] font-medium text-apple-link">Reset Apple Account password</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-apple-surface p-7 shadow-sm">
            <Calendar className="h-7 w-7 text-rose-500" />
            <span className="text-[15px] font-medium text-apple-link">Change a subscription</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-apple-surface p-7 shadow-sm">
            <CreditCard className="h-7 w-7 text-emerald-600" />
            <span className="text-[15px] font-medium text-apple-link">Billing and payments</span>
          </div>
        </div>
      </section>

      {/* Search for More Topics */}
      <section className="mx-auto max-w-[780px] px-5 pt-6 space-y-6">
        <h2 className="text-center font-display text-[28px] sm:text-[34px] font-bold text-apple-text">
          {t('support.searchHeading')}
        </h2>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-3 rounded-2xl border border-apple-border bg-white px-4 py-3 focus-within:border-apple-blue"
        >
          <Search className="h-5 w-5 text-apple-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('support.searchPlaceholder')}
            aria-label={t('support.searchPlaceholder')}
            className="flex-1 text-[16px] outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-apple-blue px-4 py-1.5 text-[13.5px] font-medium text-white hover:bg-apple-blueHover"
          >
            {t('cta.submit')}
          </button>
        </form>

        <div className="grid grid-cols-1 promomd:grid-cols-2 gap-5 pt-4">
          {filteredTopics.map((tp) => (
            <article key={tp.title} className="rounded-[22px] bg-apple-surface p-6 space-y-2">
              <h3 className="font-display text-[20px] font-semibold text-apple-text">{tp.title}</h3>
              <p className="text-[14px] leading-relaxed text-apple-secondary">{tp.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
