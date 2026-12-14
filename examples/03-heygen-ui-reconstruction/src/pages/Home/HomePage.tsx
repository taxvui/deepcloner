import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Play, Plus, Sparkles, Video } from 'lucide-react';
import { AnnouncementBanner, OnboardingStrip, QuickAppsRow } from '../../components/dashboard/DashboardWidgets';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { TEMPLATES_DATA } from '../../data/mockData';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const userDisplayName = useHeyGenStore((s) => s.userDisplayName);
  const projects = useHeyGenStore((s) => s.projects);
  const setCreateVideoModalOpen = useHeyGenStore((s) => s.setCreateVideoModalOpen);
  const openProjectInStudio = useHeyGenStore((s) => s.openProjectInStudio);
  const createProjectFromTemplate = useHeyGenStore((s) => s.createProjectFromTemplate);

  const recentThree = projects.slice(0, 3);
  const emptyPlaceholderCount = Math.max(0, 3 - recentThree.length);

  return (
    <div className="pt-5 md:pt-6 max-w-[1220px] space-y-8">
      {/* Top Greeting + Announcement Row (pr-36 on md+ avoids Ask Orby pill overlap) */}
      <header className="flex flex-col lg:flex-row lg:items-center gap-3 md:pr-[148px]">
        <h1 className="hidden md:block text-[23px] font-semibold tracking-tight text-ink-title shrink-0">
          Welcome, <span className="text-brand">{userDisplayName}</span>
        </h1>
        <AnnouncementBanner />
      </header>

      {/* Step 1 / Step 2 / Step 3 Onboarding Hero Strip */}
      <OnboardingStrip />

      {/* My videos Section (4-card grid matching home_desktop_1440x900.png) */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[14px] font-medium text-ink-body">
            <Video className="h-4 w-4 text-ink-support" />
            <span>My videos</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="text-[13px] font-medium text-ink-body hover:text-ink-title"
          >
            See all
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Frosted Slate-Teal "+ Create new video" CTA Card */}
          <button
            type="button"
            onClick={() => setCreateVideoModalOpen(true)}
            className="group relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[18px] p-4 text-white shadow-subtle transition-transform hover:scale-[1.01]"
            style={{
              background: 'linear-gradient(135deg, #b8bec4 0%, #98a8ae 52%, #74929b 100%)',
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/90 bg-white/10 group-hover:bg-white/20 transition-colors">
              <Plus className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-4 py-1.5 text-[12.5px] font-medium text-white backdrop-blur-sm">
              <Lock className="h-3.5 w-3.5 opacity-80" />
              Create new video
            </span>
          </button>

          {/* Populated Recent Project Cards */}
          {recentThree.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => {
                openProjectInStudio(proj.id);
                navigate('/create-v4/draft');
              }}
              className="group relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden rounded-[18px] border border-line-solid bg-white text-left shadow-subtle hover:shadow-elevated transition-all"
            >
              <img
                src={proj.thumbnail}
                alt={proj.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                0:{String(proj.durationSec % 60).padStart(2, '0')}
              </div>
              <div className="relative z-10 p-3.5 text-white">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold mb-1 ${
                    proj.status === 'Completed' ? 'bg-emerald-500/85' : 'bg-amber-500/85'
                  }`}
                >
                  {proj.status}
                </span>
                <p className="truncate text-[13.5px] font-semibold">{proj.title}</p>
              </div>
            </button>
          ))}

          {/* Remaining Empty Pastel Placeholder Slots (as seen on Home empty slots) */}
          {Array.from({ length: emptyPlaceholderCount }).map((_, idx) => (
            <button
              key={`placeholder-${idx}`}
              type="button"
              onClick={() => setCreateVideoModalOpen(true)}
              aria-label="Create video slot"
              className="flex aspect-[16/10] w-full items-center justify-center rounded-[18px] border border-line-solid/80 bg-gradient-to-br from-[#f8fbfb] to-[#eef7f8] hover:border-brand/40 transition-colors"
            >
              <Video className="h-5 w-5 text-slate-400/70" />
            </button>
          ))}
        </div>
      </section>

      {/* Apps Pill Row */}
      <QuickAppsRow />

      {/* Template Recommendations Strip */}
      <section className="space-y-3.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[14px] font-medium text-ink-body">
            <Sparkles className="h-4 w-4 text-brand-accessible" />
            <span>Recommended templates</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/avatar/templates')}
            className="text-[13px] font-medium text-ink-body hover:text-ink-title"
          >
            Browse templates
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEMPLATES_DATA.slice(0, 3).map((tpl) => (
            <div
              key={tpl.id}
              className="group rounded-[18px] border border-line-solid bg-white p-2.5 shadow-subtle hover:shadow-elevated transition-all"
            >
              <div className="relative aspect-video overflow-hidden rounded-[13px] bg-surface-canvas">
                <img src={tpl.thumbnail} alt={tpl.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => {
                      createProjectFromTemplate(tpl);
                      navigate('/create-v4/draft');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-title shadow"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Use template
                  </button>
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-ink-title">{tpl.title}</p>
                  <p className="text-[11.5px] text-ink-support">{tpl.category} · {tpl.durationLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/avatar/templates')}
                  className="rounded-full border border-line px-2.5 py-1 text-[11.5px] font-medium text-ink-body hover:bg-surface-canvas shrink-0"
                >
                  Preview
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
