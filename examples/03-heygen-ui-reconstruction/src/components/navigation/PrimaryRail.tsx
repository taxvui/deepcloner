import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Code2,
  Folder,
  HelpCircle,
  LogOut,
  Palette,
  PencilRuler,
  Settings,
  Sparkles,
  UserCircle2,
} from 'lucide-react';
import { HeyGenPrismLogo, PremiumDiamondIcon } from '../ui/BrandIcons';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { Modal } from '../ui/Modal';

export type PrimarySection = 'home' | 'avatar' | 'brand' | 'publish' | 'apps' | 'projects';

export function resolvePrimarySection(pathname: string): PrimarySection {
  if (pathname === '/' || pathname.startsWith('/home')) return 'home';
  if (
    pathname.startsWith('/avatar') ||
    pathname.startsWith('/templates') ||
    pathname.startsWith('/avatars') ||
    pathname.startsWith('/voices')
  ) {
    return 'avatar';
  }
  if (pathname.startsWith('/brand')) return 'brand';
  if (pathname.startsWith('/publish')) return 'publish';
  if (pathname.startsWith('/apps') || pathname.startsWith('/integrations')) return 'apps';
  if (pathname.startsWith('/projects') || pathname.startsWith('/uploads')) return 'projects';
  return 'home';
}

export const PrimaryRail: React.FC<{ joinedWithSubnav?: boolean; onNavigate?: () => void }> = ({
  joinedWithSubnav = false,
  onNavigate,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const section = resolvePrimarySection(location.pathname);

  const userInitial = useHeyGenStore((s) => s.userInitial);
  const userDisplayName = useHeyGenStore((s) => s.userDisplayName);
  const planLabel = useHeyGenStore((s) => s.planLabel);
  const setSettingsModal = useHeyGenStore((s) => s.setSettingsModal);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [accountOpen, setAccountOpen] = useState(false);
  const [devModalOpen, setDevModalOpen] = useState(false);
  const [pricingModalOpen, setPricingModalOpen] = useState(false);

  const go = (to: string) => {
    navigate(to);
    setAccountOpen(false);
    onNavigate?.();
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`relative flex w-[78px] shrink-0 flex-col items-center justify-between bg-white py-2.5 select-none ${
          joinedWithSubnav
            ? 'rounded-l-[16px] border-r border-line-solid/80'
            : 'rounded-[16px] shadow-elevated border border-line-solid/70'
        }`}
      >
        {/* Top navigation items */}
        <div className="flex w-full flex-col items-center gap-2">
          {/* Home */}
          <button
            type="button"
            onClick={() => go('/home')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'home'
                  ? 'bg-gradient-to-br from-emerald-400 via-brand to-indigo-400 shadow-sm'
                  : 'bg-transparent group-hover:bg-surface-canvas'
              }`}
            >
              {section === 'home' ? (
                <div className="h-5 w-5 rotate-45 rounded-[5px] bg-white/95 shadow-sm" />
              ) : (
                <HeyGenPrismLogo className="h-6 w-6" />
              )}
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'home' ? 'text-brand-accessible font-semibold' : 'text-ink-body'
              }`}
            >
              Home
            </span>
          </button>

          {/* Avatar */}
          <button
            type="button"
            onClick={() => go('/avatar/my-avatars')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'avatar'
                  ? 'bg-gradient-to-b from-[#33d3ff] to-[#00b7f5] text-white shadow-sm'
                  : 'text-ink-title group-hover:bg-surface-canvas'
              }`}
            >
              <UserCircle2 className="h-[21px] w-[21px]" strokeWidth={1.8} />
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'avatar' ? 'text-brand-accessible font-semibold' : 'text-ink-body'
              }`}
            >
              Avatar
            </span>
          </button>

          {/* Brand */}
          <button
            type="button"
            onClick={() => go('/brand')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'brand'
                  ? 'bg-gradient-to-br from-fuchsia-300 to-purple-400 text-white shadow-sm'
                  : 'text-ink-title group-hover:bg-surface-canvas'
              }`}
            >
              <Palette className="h-[20px] w-[20px]" strokeWidth={1.8} />
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'brand' ? 'text-purple-600 font-semibold' : 'text-ink-body'
              }`}
            >
              Brand
            </span>
          </button>

          {/* Publishing */}
          <button
            type="button"
            onClick={() => go('/publish')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'publish'
                  ? 'bg-ink-title text-white shadow-sm'
                  : 'text-ink-title group-hover:bg-surface-canvas'
              }`}
            >
              <Calendar className="h-[20px] w-[20px]" strokeWidth={1.8} />
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'publish' ? 'text-ink-title font-semibold' : 'text-ink-body'
              }`}
            >
              Publishing
            </span>
          </button>

          {/* Apps */}
          <button
            type="button"
            onClick={() => go('/apps')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'apps'
                  ? 'bg-[#2c3237] text-white shadow-sm'
                  : 'text-ink-title group-hover:bg-surface-canvas'
              }`}
            >
              <PencilRuler className="h-[20px] w-[20px]" strokeWidth={1.8} />
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'apps' ? 'text-ink-title font-semibold' : 'text-ink-body'
              }`}
            >
              Apps
            </span>
          </button>

          {/* Divider */}
          <div className="my-1 h-px w-10 bg-line-solid" />

          {/* Projects */}
          <button
            type="button"
            onClick={() => go('/projects')}
            className="group flex w-full flex-col items-center gap-1 py-1"
          >
            <div
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[13px] transition-all ${
                section === 'projects'
                  ? 'bg-[#323832] text-white shadow-sm'
                  : 'text-ink-title group-hover:bg-surface-canvas'
              }`}
            >
              <Folder className="h-[20px] w-[20px]" strokeWidth={1.8} />
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                section === 'projects' ? 'text-ink-title font-semibold' : 'text-ink-body'
              }`}
            >
              Projects
            </span>
          </button>
        </div>

        {/* Bottom controls */}
        <div className="flex w-full flex-col items-center gap-3 pb-1">
          <button
            type="button"
            onClick={() => setDevModalOpen(true)}
            title="Developers (/developers/api)"
            aria-label="Developers"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-body hover:bg-surface-canvas hover:text-ink-title transition-colors"
          >
            <Code2 className="h-[19px] w-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setPricingModalOpen(true)}
            title="Plans & Pricing"
            aria-label="Plans & Pricing"
            className="flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-brand bg-white hover:bg-brand-50 transition-colors"
          >
            <PremiumDiamondIcon className="h-4 w-4" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              aria-label="Account menu"
              className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#b91c52] text-[14px] font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              {userInitial}
            </button>

            {accountOpen && (
              <div className="absolute bottom-0 left-[52px] z-50 w-[208px] rounded-2xl border border-line-solid bg-white p-2 shadow-elevated">
                <div className="px-3 py-2 border-b border-line-solid">
                  <p className="text-[13px] font-semibold text-ink-title truncate">{userDisplayName}</p>
                  <p className="text-[11px] text-ink-support truncate">{planLabel} · Local Workspace</p>
                </div>
                <div className="py-1 flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      setPricingModalOpen(true);
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-ink-title hover:bg-surface-canvas text-left"
                  >
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Upgrade Plan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      setSettingsModal(true, 'Account');
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-ink-title hover:bg-surface-canvas text-left"
                  >
                    <Settings className="h-4 w-4 text-ink-support" />
                    Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      pushToast('Documentation', 'See docs/heygen-clone/ for DeepCloner specs & guides.');
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-ink-title hover:bg-surface-canvas text-left"
                  >
                    <HelpCircle className="h-4 w-4 text-ink-support" />
                    Help
                  </button>
                </div>
                <div className="pt-1 border-t border-line-solid">
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      pushToast('Local Demo Session', 'Authentication is mocked locally; no HeyGen account connected.');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-red-600 hover:bg-red-50 text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Honest Developers API Boundary Modal */}
      <Modal open={devModalOpen} onClose={() => setDevModalOpen(false)} title="Developers (/developers/api)" maxWidthClass="max-w-md">
        <div className="px-6 pb-6 space-y-3 text-[13px] text-ink-body">
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-amber-900 font-medium">
            Inspection Status: <code className="font-mono">UNKNOWN</code> (Redacted Boundary)
          </div>
          <p>
            During Phase 1 inspection, <code className="font-mono text-ink-title">/developers/api</code> was intentionally not opened so no private user API keys or secrets could be exposed.
          </p>
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setDevModalOpen(false)}
              className="rounded-full bg-ink-title px-4 py-2 text-[13px] font-medium text-white"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* Plans & Pricing Preview Modal */}
      <Modal open={pricingModalOpen} onClose={() => setPricingModalOpen(false)} title="Plans & Pricing (Mock Preview)" maxWidthClass="max-w-xl">
        <div className="px-6 pb-6 space-y-4">
          <p className="text-[13px] text-ink-support">
            Plan-gated controls observed with the gold diamond icon (such as Fast Beta, Render Scene, and Interactivity) are marked honestly in this local reconstruction.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-line p-4">
              <p className="text-[15px] font-semibold text-ink-title">Free Plan</p>
              <p className="text-[22px] font-bold text-ink-title mt-1">$0 <span className="text-xs font-normal text-ink-support">/ month</span></p>
              <p className="text-xs text-ink-support mt-2">3 videos/month · Public Avatars · AI Studio Editor</p>
            </div>
            <div className="rounded-2xl border-2 border-brand bg-brand-50/30 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold text-ink-title">Creator</p>
                <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-ink-title">Popular</span>
              </div>
              <p className="text-[22px] font-bold text-ink-title mt-1">$29 <span className="text-xs font-normal text-ink-support">/ month</span></p>
              <p className="text-xs text-ink-support mt-2">Unlimited videos · Fast Beta · Brand Systems · 1080p Export</p>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
