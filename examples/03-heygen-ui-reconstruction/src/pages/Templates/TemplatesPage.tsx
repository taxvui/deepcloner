import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Monitor, Play, Plus, Search, Smartphone } from 'lucide-react';
import { TEMPLATES_DATA, TemplateItem } from '../../data/mockData';
import { TemplatePreviewModal } from '../../components/templates/TemplatePreviewModal';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

const CATEGORIES = [
  'My Templates',
  'Recommended',
  'Training',
  'Corporate',
  'Marketing',
  'Sales',
  'Tutorials & Explainers',
  'Real Estate',
  'Finance',
] as const;

export const TemplatesPage: React.FC = () => {
  const navigate = useNavigate();
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const createProjectFromTemplate = useHeyGenStore((s) => s.createProjectFromTemplate);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [newVideoRatio, setNewVideoRatio] = useState<'16:9' | '9:16'>('16:9');
  const [filterRatio, setFilterRatio] = useState<'All' | '16:9' | '9:16'>('All');
  const [activeCategory, setActiveCategory] = useState<string>('Recommended');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);

  const filteredTemplates = useMemo(() => {
    return TEMPLATES_DATA.filter((tpl) => {
      if (activeCategory === 'My Templates') return false;
      if (activeCategory !== 'Recommended' && tpl.category !== activeCategory) return false;
      if (filterRatio !== 'All' && tpl.aspectRatio !== filterRatio) return false;
      if (searchQuery.trim() && !tpl.title.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [activeCategory, filterRatio, searchQuery]);

  return (
    <div className="pt-7 md:pt-9 max-w-[1040px] mx-auto space-y-8">
      {/* Centered Display Heading (matches templates_desktop_1440x900.png) */}
      <div className="text-center md:pr-20">
        <h1 className="font-display text-[28px] sm:text-[32px] font-bold tracking-tight text-ink-title">
          Welcome to AI Studio
        </h1>
      </div>

      {/* Get started section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-ink-title">
            <Play className="h-3.5 w-3.5" />
            <span>Get started</span>
          </div>
          <button
            type="button"
            onClick={() => {
              openBlankStudio({ aspectRatio: newVideoRatio });
              navigate('/create-v4/draft');
            }}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink-title hover:text-brand-accessible"
          >
            See All <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div>
          <div className="w-full sm:w-[272px]">
            <div
              onClick={() => {
                openBlankStudio({ aspectRatio: newVideoRatio });
                navigate('/create-v4/draft');
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  openBlankStudio({ aspectRatio: newVideoRatio });
                  navigate('/create-v4/draft');
                }
              }}
              className="relative flex h-[156px] cursor-pointer items-center justify-center rounded-[18px] border-2 border-dashed border-line bg-[#f4f5f7] hover:border-brand hover:bg-brand-50/20 transition-all"
            >
              {/* Top-left Landscape / Portrait switcher pill */}
              <div
                className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-white p-1 shadow-subtle border border-line-solid"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setNewVideoRatio('16:9')}
                  aria-label="Start in landscape"
                  className={`flex h-6 w-7 items-center justify-center rounded-full ${
                    newVideoRatio === '16:9' ? 'bg-surface-canvas text-ink-title' : 'text-ink-support'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setNewVideoRatio('9:16')}
                  aria-label="Start in portrait"
                  className={`flex h-6 w-7 items-center justify-center rounded-full ${
                    newVideoRatio === '9:16' ? 'bg-surface-canvas text-ink-title' : 'text-ink-support'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>

              <Plus className="h-7 w-7 text-ink-body" strokeWidth={1.6} />
            </div>
            <p className="mt-2.5 text-[13.5px] font-semibold text-ink-title">New video</p>
            <p className="text-[12px] text-ink-support">
              {newVideoRatio === '16:9' ? 'Start in landscape' : 'Start in portrait'}
            </p>
          </div>
        </div>
      </section>

      {/* "Use a template" Rounded Surface Block */}
      <section className="rounded-[24px] bg-surface-canvas p-5 sm:p-7 space-y-5 border border-line-solid/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-[19px] font-bold text-ink-title">Use a template</h2>

          <div className="flex items-center gap-2.5">
            <div className="flex h-[34px] flex-1 sm:w-[220px] items-center gap-2 rounded-full border border-line-solid bg-white px-3.5">
              <Search className="h-3.5 w-3.5 text-ink-support shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates"
                className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-ink-support"
              />
            </div>

            <div className="flex items-center rounded-full border border-line-solid bg-white p-0.5">
              <button
                type="button"
                onClick={() => setFilterRatio((r) => (r === '16:9' ? 'All' : '16:9'))}
                aria-label="Filter landscape templates"
                className={`flex h-7 w-8 items-center justify-center rounded-full ${
                  filterRatio === '16:9' ? 'bg-brand-select text-ink-title' : 'text-ink-support hover:text-ink-title'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setFilterRatio((r) => (r === '9:16' ? 'All' : '9:16'))}
                aria-label="Filter portrait templates"
                className={`flex h-7 w-8 items-center justify-center rounded-full ${
                  filterRatio === '9:16' ? 'bg-brand-select text-ink-title' : 'text-ink-support hover:text-ink-title'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-5 overflow-x-auto border-b border-line-solid pb-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative whitespace-nowrap pb-2 text-[13.5px] font-medium transition-colors ${
                  active ? 'font-semibold text-ink-title' : 'text-ink-support hover:text-ink-title'
                }`}
              >
                {cat}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>

        {/* Template Gallery Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="py-14 text-center space-y-2">
            <p className="text-[14px] font-medium text-ink-support">
              {activeCategory === 'My Templates'
                ? 'You have not saved any custom templates yet.'
                : 'No templates match your current filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Recommended');
                setFilterRatio('All');
                setSearchQuery('');
              }}
              className="rounded-full bg-white border border-line px-4 py-1.5 text-[12.5px] font-semibold text-ink-title"
            >
              Show Recommended Templates
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredTemplates.map((tpl) => (
              <div key={tpl.id} className="group cursor-pointer" onClick={() => setPreviewTemplate(tpl)}>
                <div className="relative aspect-video overflow-hidden rounded-[16px] border border-line-solid bg-white shadow-subtle">
                  <img
                    src={tpl.thumbnail}
                    alt={tpl.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-title shadow-md">
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between px-0.5">
                  <p className="text-[13.5px] font-semibold text-ink-title">{tpl.title}</p>
                  <span className="text-[12px] text-ink-support">{tpl.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={(tpl) => {
          createProjectFromTemplate(tpl);
          setPreviewTemplate(null);
          pushToast('Template loaded', `Opened "${tpl.title}" in AI Studio.`);
          navigate('/create-v4/draft');
        }}
      />
    </div>
  );
};
