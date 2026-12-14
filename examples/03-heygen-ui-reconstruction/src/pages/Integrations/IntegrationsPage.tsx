import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Check, Plus, Search } from 'lucide-react';
import { ALL_INTEGRATIONS, useHeyGenStore } from '../../stores/useHeyGenStore';
import { TEMPLATES_DATA } from '../../data/mockData';

export const IntegrationsPage: React.FC = () => {
  const connectedIds = useHeyGenStore((s) => s.connectedIntegrationIds);
  const toggleConnection = useHeyGenStore((s) => s.toggleIntegrationConnection);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'AI & Agents', 'Automation', 'Design & Video', 'CRM & Messaging'];

  const filtered = ALL_INTEGRATIONS.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (
      search.trim() &&
      !item.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      !item.description.toLowerCase().includes(search.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="pt-8 max-w-[1140px] space-y-6">
      {/* Header matching integrations_desktop_1440x900.png */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 md:pr-36">
        <div>
          <h1 className="font-display text-[28px] font-bold tracking-tight text-ink-title">
            Integrations
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-support">
            Connect HeyGen with your favorite tools
          </p>
        </div>

        <div className="flex h-9 w-full sm:w-64 items-center gap-2 rounded-full border border-line bg-white px-3.5">
          <Search className="h-3.5 w-3.5 text-ink-support" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search integrations..."
            className="w-full text-[13px] outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`whitespace-nowrap rounded-full border px-3.5 py-1 text-[12.5px] font-medium ${
              category === cat
                ? 'border-brand bg-brand-select font-semibold text-ink-title'
                : 'border-line-solid bg-white text-ink-body hover:bg-surface-canvas'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4-Column Partner Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const isConnected = connectedIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => {
                toggleConnection(item.id);
                pushToast(
                  isConnected ? `Disconnected ${item.name}` : `Connected ${item.name}`,
                  'Saved mock integration status locally.'
                );
              }}
              className={`group flex cursor-pointer flex-col justify-between rounded-[18px] border p-5 transition-all bg-white shadow-subtle hover:shadow-elevated ${
                isConnected ? 'border-brand/70 ring-1 ring-brand/25' : 'border-line-solid'
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-[13px] font-extrabold shadow-sm"
                    style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                  >
                    {item.iconText}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-canvas text-ink-support group-hover:text-ink-title">
                      {isConnected ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
                    </span>
                    {item.isNew && (
                      <span className="rounded-full bg-[#00bf8f] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        NEW
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-[14.5px] font-bold text-ink-title">{item.name}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-support line-clamp-3">
                  {item.description}
                </p>
              </div>

              {isConnected && (
                <span className="mt-3 inline-block text-[11.5px] font-semibold text-brand-accessible">
                  Connected
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AppLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const pushToast = useHeyGenStore((s) => s.pushToast);
  const [cat, setCat] = useState<'All Apps' | 'Create' | 'Enhance' | 'Edit' | 'Interactive'>('All Apps');

  const spotlight = [
    { title: 'Translate Videos', cta: 'Try Translate Videos', thumb: TEMPLATES_DATA[0].thumbnail },
    { title: 'PPT/PDF to Video', cta: 'Try PPT/PDF to Video', thumb: TEMPLATES_DATA[1].thumbnail },
    { title: 'Creative Studio', cta: 'Try Creative Studio', thumb: TEMPLATES_DATA[2].thumbnail },
  ];

  return (
    <div className="pt-8 max-w-[1120px] space-y-7">
      <h1 className="font-display text-[28px] font-bold text-ink-title md:pr-36">App Library</h1>

      {/* Featured Gradient Hero (matches apps_desktop_1440x900.png) */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 rounded-[24px] bg-gradient-to-r from-[#dbe4ff] via-[#e5e2ff] to-[#f5e1ff] p-7">
        <div className="max-w-lg space-y-3">
          <h2 className="font-display text-[28px] font-extrabold text-ink-title">Prompt to Video</h2>
          <p className="text-[13.5px] leading-relaxed text-ink-body">
            From idea to finished video with just a prompt. Type your idea. Click generate. Get a share-ready video faster than you can think.
          </p>
          <button
            type="button"
            onClick={() => {
              openBlankStudio({ aspectRatio: '16:9' });
              navigate('/create-v4/draft');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-ink-title shadow-subtle hover:bg-white"
          >
            Try Video Agent <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <img
          src={TEMPLATES_DATA[2].thumbnail}
          alt="Prompt to Video showcase"
          className="h-36 w-full lg:w-72 rounded-2xl object-cover shadow-subtle border border-white/80"
        />
      </div>

      {/* Category Segmented Pill */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-line-solid bg-white p-1 shadow-subtle">
          {(['All Apps', 'Create', 'Enhance', 'Edit', 'Interactive'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                cat === c ? 'bg-surface-canvas text-ink-title shadow-sm' : 'text-ink-support hover:text-ink-title'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Spotlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {spotlight.map((sp) => (
          <div
            key={sp.title}
            onClick={() => {
              openBlankStudio({ aspectRatio: '16:9' });
              navigate('/create-v4/draft');
            }}
            className="group relative flex h-[196px] cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] p-5 text-white shadow-subtle"
          >
            <img
              src={sp.thumb}
              alt={sp.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/30" />
            <h3 className="relative z-10 font-display text-[20px] font-bold">{sp.title}</h3>
            <span className="relative z-10 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/40 bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold backdrop-blur-sm">
              {sp.cta} <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}
      </div>

      <div className="text-center pt-2">
        <h2 className="font-display text-[24px] font-bold text-ink-title">
          Apps to <span className="text-brand underline decoration-brand decoration-2 underline-offset-4">create</span> avatars, videos, images and more.
        </h2>
        <button
          type="button"
          onClick={() => {
            navigate('/apps/integrations');
            pushToast('Integrations', 'Switched to 3rd-party workflow integrations.');
          }}
          className="mt-3 text-[13px] font-semibold text-brand-accessible hover:underline"
        >
          View 16+ Partner Integrations →
        </button>
      </div>
    </div>
  );
};

export const PublishingPage: React.FC = () => {
  const setCreateVideoModalOpen = useHeyGenStore((s) => s.setCreateVideoModalOpen);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Needs review' | 'Scheduled' | 'Published'>('All');

  const columns = ['Needs review', 'Scheduled', 'Published'] as const;

  return (
    <div className="pt-8 max-w-[1160px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 md:pr-36">
        <div className="flex items-center gap-6 border-b border-line-solid">
          <span className="relative pb-2.5 text-[18px] font-bold text-ink-title">
            Posts
            <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand" />
          </span>
          <span className="pb-2.5 text-[18px] font-semibold text-ink-support">Social accounts (0)</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-title hover:bg-surface-canvas"
          >
            <Calendar className="h-3.5 w-3.5" /> View Calendar
          </button>
          <button
            type="button"
            onClick={() => setCreateVideoModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink-title px-4 py-2 text-[13px] font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add videos
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto">
        {(['All', 'Needs review', 'Scheduled', 'Published'] as const).map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => setStatusFilter(pill)}
            className={`rounded-full border px-3.5 py-1 text-[12.5px] font-medium ${
              statusFilter === pill
                ? 'border-brand bg-brand-select font-semibold text-ink-title'
                : 'border-line-solid bg-white text-ink-body'
            }`}
          >
            {pill}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col} className="rounded-2xl border border-line-solid bg-surface-canvas/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-ink-title">{col}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-ink-support border border-line-solid">
                0
              </span>
            </div>
            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-line bg-white/70 text-[12.5px] text-ink-support">
              No social posts in {col.toLowerCase()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
