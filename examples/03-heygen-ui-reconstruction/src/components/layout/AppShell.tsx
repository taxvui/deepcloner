import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, PanelLeftOpen, X } from 'lucide-react';
import { PrimaryRail, resolvePrimarySection } from '../navigation/PrimaryRail';
import { SecondarySidebar } from '../navigation/SecondarySidebar';
import { OrbyMascotIcon } from '../ui/BrandIcons';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { CreateVideoModal, OrbyAssistantDrawer, SettingsModal } from './GlobalModals';
import { ToastContainer } from '../ui/ToastContainer';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const pathname = location.pathname;
  const section = resolvePrimarySection(pathname);

  const secondaryNavCollapsed = useHeyGenStore((s) => s.secondaryNavCollapsed);
  const toggleSecondaryNav = useHeyGenStore((s) => s.toggleSecondaryNav);
  const mobileNavOpen = useHeyGenStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useHeyGenStore((s) => s.setMobileNavOpen);
  const setOrbyDrawerOpen = useHeyGenStore((s) => s.setOrbyDrawerOpen);

  const hasSubnav = section !== 'home' && section !== 'publish';
  const showDesktopSubnav = hasSubnav && !secondaryNavCollapsed;

  const isHome = section === 'home';
  const isApps = pathname === '/apps';

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden ${
        isHome ? 'home-aurora-bg' : isApps ? 'apps-dot-bg' : 'bg-white'
      }`}
    >
      {/* Mobile Top Header Bar (matches home_mobile_390x844.png) */}
      <div className="flex md:hidden items-center justify-between px-4 pt-3 pb-2">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-elevated border border-line-solid text-ink-title"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setOrbyDrawerOpen(true)}
          aria-label="Ask Orby"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-elevated border border-line-solid"
        >
          <OrbyMascotIcon className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#e54945] px-1 text-[10px] font-bold text-white">
            2
          </span>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden bg-black/40 backdrop-blur-[1px]"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="relative flex h-full max-w-[310px] bg-white shadow-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <PrimaryRail joinedWithSubnav={hasSubnav} onNavigate={() => setMobileNavOpen(false)} />
            {hasSubnav && <SecondarySidebar section={section} onNavigate={() => setMobileNavOpen(false)} />}
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close navigation drawer"
              className="absolute top-3 right-3 rounded-full p-1.5 text-ink-support hover:bg-surface-canvas"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Desktop / Tablet Floating Left Navigation Island (8.8px outer inset) */}
      <div
        className={`hidden md:flex fixed top-[9px] left-[9px] bottom-[9px] z-30 ${
          showDesktopSubnav ? 'rounded-[16px] shadow-elevated border border-line-solid/80 bg-white' : ''
        }`}
      >
        <PrimaryRail joinedWithSubnav={showDesktopSubnav} />
        {showDesktopSubnav && <SecondarySidebar section={section} />}
      </div>

      {/* Re-expand secondary drawer pill when collapsed */}
      {hasSubnav && secondaryNavCollapsed && (
        <button
          type="button"
          onClick={toggleSecondaryNav}
          title="Expand sub-navigation"
          aria-label="Expand sub-navigation"
          className="hidden md:flex fixed top-6 left-[98px] z-30 h-8 w-8 items-center justify-center rounded-lg border border-line-solid bg-white text-ink-support shadow-subtle hover:text-ink-title"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}

      {/* Desktop / Tablet Floating Top-Right "Ask Orby" Pill (132x40px at top:24, right:24) */}
      <button
        type="button"
        onClick={() => setOrbyDrawerOpen(true)}
        className="hidden md:flex fixed top-6 right-6 z-30 h-[40px] items-center gap-2 rounded-full bg-white pl-3 pr-4 shadow-elevated border border-line-solid/80 hover:bg-surface-canvas/50 transition-colors"
      >
        <OrbyMascotIcon className="h-6 w-6" />
        <span className="text-[13.5px] font-semibold text-ink-title">Ask Orby</span>
        <span className="absolute -top-1.5 -right-1 flex h-[20px] min-w-[20px] items-center justify-center rounded-full bg-[#e54945] px-1 text-[11px] font-bold text-white shadow-sm">
          2
        </span>
      </button>

      {/* Main Content Container */}
      <main
        className={`min-h-screen transition-[padding] duration-200 ${
          showDesktopSubnav
            ? 'md:pl-[312px] lg:pl-[324px]'
            : isHome
              ? 'md:pl-[108px] xl:pl-[144px]'
              : 'md:pl-[108px]'
        } px-4 sm:px-6 md:pr-8 pb-14`}
      >
        {children}
      </main>

      <SettingsModal />
      <CreateVideoModal />
      <OrbyAssistantDrawer />
      <ToastContainer />
    </div>
  );
};
