import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Languages, Lock, PlayCircle, UserCircle2, Video, Wand2, X } from 'lucide-react';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

export const AnnouncementBanner: React.FC = () => {
  const navigate = useNavigate();
  const dismissed = useHeyGenStore((s) => s.announcementDismissed);
  const dismiss = useHeyGenStore((s) => s.dismissAnnouncement);
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);

  if (dismissed) return null;

  return (
    <div className="flex flex-1 max-w-[780px] items-center justify-between gap-2 rounded-full border border-sky-300/80 bg-white/95 px-3 py-1.5 shadow-subtle">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-700 text-[11px] font-bold text-white shadow-sm">
          6
        </span>
        <p className="truncate text-[12.5px] text-ink-body">
          <strong className="font-semibold text-ink-title mr-1.5">Meet Avatar 6</strong>
          <span className="hidden sm:inline">The #1 rated, most lifelike avatar model in the world.</span>
        </p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            openBlankStudio({ aspectRatio: '16:9' });
            navigate('/create-v4/draft');
          }}
          className="rounded-full bg-ink-title px-3.5 py-1 text-[12px] font-semibold text-white hover:opacity-90 transition-opacity"
        >
          Try it
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="flex h-6 w-6 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export const OnboardingStrip: React.FC = () => {
  const navigate = useNavigate();
  const setCreateVideoModalOpen = useHeyGenStore((s) => s.setCreateVideoModalOpen);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_176px_176px] gap-4">
      {/* Step 1 Dark Hero Banner (849x144 at 1440px) */}
      <div
        className="relative flex flex-col sm:flex-row sm:items-center justify-between overflow-hidden rounded-[20px] px-6 py-5 min-h-[144px] text-white"
        style={{
          background: 'linear-gradient(112deg, #0b1121 0%, #152236 54%, #243e4c 100%)',
        }}
      >
        {/* Decorative 3D prism petals observed on Home Step 1 */}
        <div className="pointer-events-none absolute right-[130px] -top-3 hidden md:block opacity-90">
          <svg width="240" height="160" viewBox="0 0 240 160" fill="none" aria-hidden="true">
            <path d="M98 14L32 92C27 98 32 106 40 103L110 72C116 69 118 61 114 55L106 16C105 11 101 10 98 14Z" fill="url(#st1)" />
            <path d="M138 14L210 88C215 93 210 102 202 99L132 68C126 65 124 58 127 52L131 16C132 11 135 11 138 14Z" fill="url(#st2)" />
            <path d="M104 106L36 144C30 148 33 158 41 158H106C112 158 116 153 115 147L111 110C110 105 107 104 104 106Z" fill="#d8b4fe" fillOpacity="0.85" />
            <path d="M136 102L204 142C210 146 207 158 199 158H136C130 158 126 153 126 147L129 106C129 101 133 100 136 102Z" fill="#00c4ff" />
            <defs>
              <linearGradient id="st1" x1="32" y1="14" x2="115" y2="103" gradientUnits="userSpaceOnUse">
                <stop stopColor="#34d399" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="st2" x1="127" y1="14" x2="212" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a78bfa" />
                <stop offset="1" stopColor="#818cf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 flex items-center gap-5">
          <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-[#00b8ff] ring-4 ring-[#00c4ff]/30 shadow-lg">
            <UserCircle2 className="h-11 w-11 text-sky-950/75" strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-[12.5px] font-semibold text-slate-200">Step 1</p>
            <h2 className="font-display text-[22px] sm:text-[25px] font-bold tracking-tight text-white leading-snug">
              Create your free Avatar
            </h2>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-950/80 border border-brand/30 px-3 py-0.5 text-[11.5px] font-medium text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Takes 2 minutes
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-4 sm:mt-0 self-end sm:self-center">
          <button
            type="button"
            onClick={() => navigate('/avatar/my-avatars')}
            className="rounded-full border border-brand/60 bg-sky-900/55 px-5 py-2 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-sky-800/75 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Step 2 & Step 3 Cards */}
      <div className="grid grid-cols-2 lg:contents gap-3">
        <button
          type="button"
          onClick={() => pushToast('Step 2: Tune Avatar', 'Select any avatar in Avatar Library to customize looks & voice.')}
          className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#eff3f6] p-4 min-h-[96px] lg:min-h-[144px] text-left hover:bg-[#e7edf2] transition-colors"
        >
          <span className="text-[12px] font-medium text-ink-support">Step 2</span>
          <PlayCircle className="pointer-events-none absolute -right-2 top-3 h-16 w-16 text-slate-400/20 hidden lg:block" />
          <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-300/60 px-3 py-1.5 text-[12.5px] font-semibold text-ink-title w-full">
            Tune Avatar
            <Lock className="h-3.5 w-3.5 text-ink-support" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setCreateVideoModalOpen(true)}
          className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#eff3f6] p-4 min-h-[96px] lg:min-h-[144px] text-left hover:bg-[#e7edf2] transition-colors"
        >
          <span className="text-[12px] font-medium text-ink-support">Step 3</span>
          <Video className="pointer-events-none absolute -right-2 top-3 h-16 w-16 text-slate-400/20 hidden lg:block" />
          <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-300/60 px-3 py-1.5 text-[12.5px] font-semibold text-ink-title w-full">
            Create Video
            <Lock className="h-3.5 w-3.5 text-ink-support" />
          </span>
        </button>
      </div>
    </div>
  );
};

export const QuickAppsRow: React.FC = () => {
  const navigate = useNavigate();
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const items = [
    {
      id: 'prompt-video',
      title: 'Prompt to video',
      icon: Wand2,
      action: () => {
        openBlankStudio({ aspectRatio: '16:9' });
        navigate('/create-v4/draft');
      },
    },
    {
      id: 'ppt-video',
      title: 'PPT/PDF to video',
      icon: FileText,
      action: () => {
        navigate('/projects/assets');
        pushToast('PPT/PDF Import', 'Upload slides in Assets or attach media inside AI Studio.');
      },
    },
    {
      id: 'translate-video',
      title: 'Translate a video',
      icon: Languages,
      action: () => {
        navigate('/apps');
      },
    },
  ];

  return (
    <section className="space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[14px] font-medium text-ink-body">
          <span className="grid grid-cols-2 gap-0.5">
            <span className="h-1.5 w-1.5 rounded-[1.5px] border border-ink-body" />
            <span className="h-1.5 w-1.5 rounded-[1.5px] border border-ink-body" />
            <span className="h-1.5 w-1.5 rounded-[1.5px] border border-ink-body" />
            <span className="h-1.5 w-1.5 rounded-[1.5px] border border-ink-body" />
          </span>
          <span>Apps</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/apps')}
          className="sm:hidden text-[13px] font-medium text-ink-body hover:text-ink-title"
        >
          See all
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              className="flex h-[72px] items-center gap-3.5 rounded-full border border-line-solid bg-white px-5 shadow-subtle hover:border-brand/60 hover:shadow-elevated transition-all text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-canvas text-ink-title">
                <Icon className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </span>
              <span className="text-[14px] font-semibold text-ink-title">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div className="hidden sm:flex justify-center pt-1">
        <button
          type="button"
          onClick={() => navigate('/apps')}
          className="text-[13px] font-medium text-ink-body hover:text-ink-title transition-colors"
        >
          See all apps
        </button>
      </div>
    </section>
  );
};
