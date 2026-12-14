import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AudioLines,
  BookOpen,
  FolderPlus,
  Home,
  LayoutGrid,
  Palette,
  PanelLeftClose,
  PlaySquare,
  Share2,
  Trash2,
  UploadCloud,
  UserCircle2,
} from 'lucide-react';
import { PrimarySection } from './PrimaryRail';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

interface SecondarySidebarProps {
  section: PrimarySection;
  onNavigate?: () => void;
}

export const SecondarySidebar: React.FC<SecondarySidebarProps> = ({ section, onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const folders = useHeyGenStore((s) => s.folders);
  const createFolder = useHeyGenStore((s) => s.createFolder);
  const brandKits = useHeyGenStore((s) => s.brandKits);
  const projects = useHeyGenStore((s) => s.projects);
  const toggleSecondaryNav = useHeyGenStore((s) => s.toggleSecondaryNav);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [addingFolder, setAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  if (section === 'home' || section === 'publish') {
    return null;
  }

  const go = (to: string) => {
    navigate(to);
    onNavigate?.();
  };

  const navItemClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-[13px] transition-colors ${
      active
        ? 'bg-brand-select font-semibold text-ink-title'
        : 'font-medium text-ink-body hover:bg-surface-canvas hover:text-ink-title'
    }`;

  return (
    <aside className="flex w-[216px] shrink-0 flex-col justify-between bg-white rounded-r-[16px] px-3.5 py-4 select-none">
      <div className="space-y-4">
        {/* Header with collapse icon */}
        <div className="flex items-center justify-between px-1.5">
          <span className="text-[14px] font-semibold text-ink-support">
            {section === 'avatar' && 'Manage Avatars'}
            {section === 'projects' && 'Projects'}
            {section === 'brand' && 'Brand'}
            {section === 'apps' && 'Apps'}
          </span>
          <button
            type="button"
            onClick={toggleSecondaryNav}
            title="Collapse navigation"
            aria-label="Collapse navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-support hover:bg-surface-canvas hover:text-ink-title transition-colors"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>

        {/* Section-specific links */}
        {section === 'avatar' && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => go('/avatar/my-avatars')}
              className={navItemClass(
                pathname.startsWith('/avatar/my-avatars') || pathname.startsWith('/avatars')
              )}
            >
              <UserCircle2 className="h-4 w-4" />
              Avatars
            </button>
            <button
              type="button"
              onClick={() => go('/avatar/voices')}
              className={navItemClass(pathname.startsWith('/avatar/voices') || pathname.startsWith('/voices'))}
            >
              <AudioLines className="h-4 w-4" />
              Voices
            </button>
            <button
              type="button"
              onClick={() => go('/avatar/templates')}
              className={navItemClass(
                pathname.startsWith('/avatar/templates') || pathname.startsWith('/templates')
              )}
            >
              <LayoutGrid className="h-4 w-4" />
              Templates
            </button>
          </div>
        )}

        {section === 'projects' && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => go('/projects')}
              className={navItemClass(pathname === '/projects')}
            >
              <PlaySquare className="h-4 w-4" />
              My Projects
            </button>

            <button
              type="button"
              onClick={() => go('/projects/assets')}
              className={navItemClass(pathname === '/projects/assets' || pathname === '/uploads')}
            >
              <UploadCloud className="h-4 w-4" />
              Assets
            </button>

            <div className="pt-2 pl-2 space-y-1">
              {folders
                .filter((f) => f !== 'My Projects')
                .map((folder) => (
                  <button
                    key={folder}
                    type="button"
                    onClick={() => go(`/projects?folder=${encodeURIComponent(folder)}`)}
                    className="flex w-full items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] text-ink-body hover:bg-surface-canvas"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    <span className="truncate">{folder}</span>
                  </button>
                ))}

              {addingFolder ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newFolderName.trim()) {
                      createFolder(newFolderName);
                      pushToast('Folder created', `Added "${newFolderName.trim()}"`);
                    }
                    setNewFolderName('');
                    setAddingFolder(false);
                  }}
                  className="px-1 pt-1"
                >
                  <input
                    type="text"
                    autoFocus
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    onBlur={() => setAddingFolder(false)}
                    placeholder="Folder name..."
                    className="w-full rounded-lg border border-brand px-2.5 py-1 text-[12px] outline-none"
                  />
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingFolder(true)}
                  className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] text-ink-support hover:bg-surface-canvas hover:text-ink-title"
                >
                  <FolderPlus className="h-3.5 w-3.5" />
                  New Folder
                </button>
              )}
            </div>
          </div>
        )}

        {section === 'brand' && (
          <div className="space-y-1">
            <button type="button" onClick={() => go('/brand')} className={navItemClass(true)}>
              <Palette className="h-4 w-4" />
              Brand Systems
            </button>
            <button
              type="button"
              onClick={() => pushToast('Brand Glossary', 'Manage pronunciation rules inside any Brand Kit card.')}
              className={navItemClass(false)}
            >
              <BookOpen className="h-4 w-4" />
              Brand Glossary
            </button>
            <div className="my-2 h-px bg-line-solid" />
            {brandKits.map((bk) => (
              <button
                key={bk.id}
                type="button"
                onClick={() => go('/brand')}
                className="w-full truncate rounded-xl px-3 py-1.5 text-left text-[12.5px] text-ink-body hover:bg-surface-canvas"
              >
                {bk.name}
              </button>
            ))}
          </div>
        )}

        {section === 'apps' && (
          <div className="space-y-3">
            <div className="space-y-1">
              <button type="button" onClick={() => go('/apps')} className={navItemClass(pathname === '/apps')}>
                <Home className="h-4 w-4" />
                Home
              </button>
              <button
                type="button"
                onClick={() => go('/apps/integrations')}
                className={navItemClass(
                  pathname.startsWith('/apps/integrations') || pathname.startsWith('/integrations')
                )}
              >
                <Share2 className="h-4 w-4" />
                Integrations
              </button>
            </div>
            <div className="border-t border-line-solid pt-3 px-2">
              <p className="text-[11px] font-semibold tracking-wider text-ink-support uppercase">Recents</p>
              {projects.length === 0 ? (
                <p className="mt-2 text-[12px] text-ink-support leading-relaxed">
                  Your recent outputs will appear here
                </p>
              ) : (
                <div className="mt-2 space-y-1">
                  {projects.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go('/create-v4/draft')}
                      className="block w-full truncate rounded-lg px-2 py-1 text-left text-[12px] text-ink-body hover:bg-surface-canvas"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {section === 'projects' && (
        <div className="border-t border-line-solid pt-3">
          <button
            type="button"
            onClick={() => pushToast('Trash is empty', 'Deleted projects are removed from local state.')}
            className="flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-[13px] text-ink-support hover:bg-surface-canvas hover:text-ink-title"
          >
            <Trash2 className="h-4 w-4" />
            Trash
          </button>
        </div>
      )}
    </aside>
  );
};
