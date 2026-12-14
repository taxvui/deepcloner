import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FOOTER_COLUMNS, FOOTNOTES_TEXT } from '../data/appleSiteData';
import { useI18n } from '../i18n/I18nProvider';

export const AppleFooter: React.FC = () => {
  const { locale, setLocale, t } = useI18n();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flatGroups = FOOTER_COLUMNS.flat();

  return (
    <footer className="w-full bg-apple-surface text-[12px] leading-[1.34] tracking-[-0.01em] text-black/55 border-t border-black/[0.08]">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6 py-5 space-y-5">
        {/* Footnotes Region */}
        <section aria-label="Footnotes" className="space-y-2.5 border-b border-black/[0.14] pb-5">
          {FOOTNOTES_TEXT.map((note, idx) => (
            <p key={idx}>{note}</p>
          ))}
        </section>

        {/* Desktop 5-Column Apple Directory (>= 834px, matches step_38_shot_9_hp_scroll_7.png) */}
        <nav aria-label="Apple Directory" className="hidden navmd:grid grid-cols-5 gap-6 pt-1">
          {FOOTER_COLUMNS.map((colGroups, colIdx) => (
            <div key={colIdx} className="space-y-6">
              {colGroups.map((grp) => (
                <div key={grp.id} className="space-y-2">
                  <h3 className="font-semibold text-black/85">{grp.title}</h3>
                  <ul className="space-y-2 text-black/70">
                    {grp.links.map((lnk) => (
                      <li key={lnk.label}>
                        <Link to={lnk.to} className="hover:underline">
                          {lnk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Mobile / Compact 11-Section Accordion Directory (<= 833px, matches step_98_shot_1) */}
        <nav aria-label="Apple Directory Mobile" className="navmd:hidden divide-y divide-black/[0.14]">
          {flatGroups.map((grp) => {
            const open = Boolean(expandedIds[grp.id]);
            return (
              <div key={grp.id} className="py-2.5">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => toggleSection(grp.id)}
                  className="flex w-full items-center justify-between py-1 text-left font-normal text-black/85"
                >
                  <span>{grp.title}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-black/60 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && (
                  <ul className="mt-2 space-y-2 pl-2 pb-1 text-black/70">
                    {grp.links.map((lnk) => (
                      <li key={lnk.label}>
                        <Link to={lnk.to} className="block py-0.5 hover:underline">
                          {lnk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* More ways to shop & Legal Bottom Bar */}
        <div className="pt-3 space-y-3">
          <p className="border-b border-black/[0.14] pb-3">{t('footer.moreWays')}</p>

          <div className="flex flex-col navmd:flex-row navmd:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-6">
              <span>{t('footer.copyright')}</span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-black/75">
                <Link to="/support" className="hover:underline">
                  {t('footer.privacy')}
                </Link>
                <span className="text-black/25">|</span>
                <Link to="/support" className="hover:underline">
                  {t('footer.terms')}
                </Link>
                <span className="text-black/25">|</span>
                <Link to="/store" className="hover:underline">
                  {t('footer.sales')}
                </Link>
                <span className="text-black/25">|</span>
                <Link to="/support" className="hover:underline">
                  {t('footer.legal')}
                </Link>
                <span className="text-black/25">|</span>
                <Link to="/store" className="hover:underline">
                  {t('footer.sitemap')}
                </Link>
              </div>
            </div>

            {/* Observed Apple.com Bottom-Right Country & Español Link */}
            <div className="flex items-center gap-2 text-black/75 shrink-0">
              <button
                type="button"
                onClick={() => setLocale('en-US')}
                className={locale === 'en-US' ? 'font-semibold hover:underline' : 'hover:underline'}
              >
                {t('footer.countryEn')}
              </button>
              <span className="text-black/25">|</span>
              <button
                type="button"
                onClick={() => setLocale('es-US')}
                className={locale === 'es-US' ? 'font-semibold hover:underline' : 'hover:underline'}
              >
                {t('footer.countryEs')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
