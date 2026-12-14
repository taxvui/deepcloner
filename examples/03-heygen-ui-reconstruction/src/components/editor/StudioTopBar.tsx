import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Download,
  HelpCircle,
  Menu,
  Monitor,
  PanelLeft,
  PencilRuler,
  Redo2,
  Save,
  Smartphone,
  Undo2,
} from 'lucide-react';
import { OrbyMascotIcon } from '../ui/BrandIcons';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

interface StudioTopBarProps {
  canGenerate: boolean;
  onOpenGenerateModal: () => void;
}

export const StudioTopBar: React.FC<StudioTopBarProps> = ({ canGenerate, onOpenGenerateModal }) => {
  const navigate = useNavigate();
  const studioTitle = useHeyGenStore((s) => s.studioTitle);
  const setStudioTitle = useHeyGenStore((s) => s.setStudioTitle);
  const aspectRatio = useHeyGenStore((s) => s.studioAspectRatio);
  const setAspectRatio = useHeyGenStore((s) => s.setStudioAspectRatio);
  const studioScenes = useHeyGenStore((s) => s.studioScenes);
  const setOrbyDrawerOpen = useHeyGenStore((s) => s.setOrbyDrawerOpen);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [menuOpen, setMenuOpen] = useState(false);
  const [appsNavOpen, setAppsNavOpen] = useState(false);

  const downloadScriptTxt = () => {
    const content = studioScenes
      .map((sc, i) => `--- Scene ${i + 1} ---\n${sc.script || '(No script)'}`)
      .join('\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(studioTitle || 'untitled-video').toLowerCase().replace(/\s+/g, '-')}-script.txt`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Script downloaded', 'Exported scene scripts as plain text.');
  };

  return (
    <header className="relative z-30 flex h-[52px] w-full items-center justify-between bg-white px-3 sm:px-4 border-b border-line-solid/80 select-none">
      {/* Left controls: Apps pill, Menu, Video Title, 9:16 / 16:9 toggle, Undo/Redo */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setAppsNavOpen((v) => !v)}
            className="flex h-[38px] items-center gap-2 rounded-xl border border-line-solid bg-white px-2.5 shadow-subtle hover:bg-surface-canvas transition-colors"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2c3237] text-white">
              <PencilRuler className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline text-[12.5px] font-semibold text-ink-title">Apps</span>
            <PanelLeft className="h-3.5 w-3.5 text-ink-support" />
          </button>

          {appsNavOpen && (
            <div className="absolute left-0 top-11 z-50 w-48 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="w-full rounded-xl px-3 py-2 text-left font-medium text-ink-title hover:bg-surface-canvas"
              >
                ← Back to Home
              </button>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="w-full rounded-xl px-3 py-2 text-left font-medium text-ink-title hover:bg-surface-canvas"
              >
                My Projects
              </button>
              <button
                type="button"
                onClick={() => navigate('/avatar/templates')}
                className="w-full rounded-xl px-3 py-2 text-left font-medium text-ink-title hover:bg-surface-canvas"
              >
                Templates Gallery
              </button>
              <button
                type="button"
                onClick={() => navigate('/avatar/my-avatars')}
                className="w-full rounded-xl px-3 py-2 text-left font-medium text-ink-title hover:bg-surface-canvas"
              >
                Avatar Library
              </button>
            </div>
          )}
        </div>

        {/* Hamburger Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Studio file menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-body hover:bg-surface-canvas hover:text-ink-title"
          >
            <Menu className="h-4 w-4" />
          </button>

          {menuOpen && (
            <div className="absolute left-0 top-10 z-50 w-52 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  pushToast('Draft saved', 'All studio scenes are persisted to localStorage.');
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-title hover:bg-surface-canvas"
              >
                <Save className="h-3.5 w-3.5 text-ink-support" />
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  downloadScriptTxt();
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-title hover:bg-surface-canvas"
              >
                <Download className="h-3.5 w-3.5 text-ink-support" />
                Download script (.txt)
              </button>
              <div className="my-1 h-px bg-line-solid" />
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/projects');
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-body hover:bg-surface-canvas"
              >
                Exit to Projects
              </button>
            </div>
          )}
        </div>

        {/* Editable Video Title */}
        <input
          type="text"
          aria-label="Video name"
          value={studioTitle}
          onChange={(e) => setStudioTitle(e.target.value)}
          className="w-28 sm:w-40 truncate rounded-lg px-2 py-1 text-[13.5px] font-semibold text-ink-title outline-none hover:bg-surface-canvas focus:bg-surface-canvas focus:ring-1 focus:ring-brand"
        />

        {/* Portrait 9:16 / Landscape 16:9 Segmented Toggle */}
        <div className="flex items-center rounded-full border border-line-solid bg-surface-canvas p-0.5">
          <button
            type="button"
            onClick={() => setAspectRatio('9:16')}
            aria-label="Portrait 9:16"
            title="Portrait (9:16)"
            className={`flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
              aspectRatio === '9:16' ? 'bg-white text-ink-title shadow-sm' : 'text-ink-support hover:text-ink-title'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAspectRatio('16:9')}
            aria-label="Landscape 16:9"
            title="Landscape (16:9)"
            className={`flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
              aspectRatio === '16:9' ? 'bg-white text-ink-title shadow-sm' : 'text-ink-support hover:text-ink-title'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Undo / Redo circular buttons */}
        <div className="hidden md:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => pushToast('Undo', 'Scene state synced.')}
            aria-label="Undo"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-canvas text-ink-support hover:text-ink-title"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => pushToast('Redo', 'Scene state synced.')}
            aria-label="Redo"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-canvas text-ink-support hover:text-ink-title"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Right controls: Help, Generate Pill, Orby Icon */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() =>
            pushToast(
              'AI Studio Shortcuts',
              'Type a script or click "Script Writer" on the left to enable mock video generation.'
            )
          }
          aria-label="Studio help"
          className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
        >
          <HelpCircle className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            if (!canGenerate) {
              pushToast('Script is empty', 'Enter a script or click "Script Writer" before generating.');
              return;
            }
            onOpenGenerateModal();
          }}
          className={`h-[32px] rounded-full px-4 text-[13px] font-semibold transition-all ${
            canGenerate
              ? 'bg-brand text-ink-title shadow-sm hover:bg-brand-accessible hover:text-white'
              : 'bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed'
          }`}
        >
          Generate
        </button>

        <button
          type="button"
          onClick={() => setOrbyDrawerOpen(true)}
          aria-label="Open Orby assistant"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface-canvas"
        >
          <OrbyMascotIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
};
