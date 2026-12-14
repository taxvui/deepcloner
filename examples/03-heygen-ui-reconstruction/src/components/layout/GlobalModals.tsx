import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, PanelLeftOpen, Send, Sparkles, Video, X } from 'lucide-react';
import { PrimaryRail, resolvePrimarySection } from '../navigation/PrimaryRail';
import { SecondarySidebar } from '../navigation/SecondarySidebar';
import { OrbyMascotIcon } from '../ui/BrandIcons';
import { Modal } from '../ui/Modal';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { AVATARS_DATA } from '../../data/mockData';

export const SettingsModal: React.FC = () => {
  const open = useHeyGenStore((s) => s.settingsModalOpen);
  const activeSection = useHeyGenStore((s) => s.settingsActiveSection);
  const setSettingsModal = useHeyGenStore((s) => s.setSettingsModal);
  const userDisplayName = useHeyGenStore((s) => s.userDisplayName);
  const userInitial = useHeyGenStore((s) => s.userInitial);
  const planLabel = useHeyGenStore((s) => s.planLabel);
  const updateUserDisplayName = useHeyGenStore((s) => s.updateUserDisplayName);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [draftName, setDraftName] = useState(userDisplayName);

  const profileTabs = ['Account', 'Preferences', 'Personalization', 'Shared avatars', 'Connections'];
  const workspaceTabs = ['General', 'Plan & Billing', 'Usage & History', 'Security'];

  return (
    <Modal
      open={open}
      onClose={() => setSettingsModal(false)}
      title="Settings"
      maxWidthClass="max-w-4xl"
      hideHeader
    >
      <div className="flex flex-col sm:flex-row min-h-[520px]">
        <div className="w-full sm:w-[220px] shrink-0 border-b sm:border-b-0 sm:border-r border-line-solid bg-surface-canvas/70 p-4 space-y-5">
          <div>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-support">
              Profile Settings
            </p>
            <div className="mt-2 space-y-0.5">
              {profileTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSettingsModal(true, tab)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                    activeSection === tab
                      ? 'bg-brand-select font-semibold text-ink-title'
                      : 'text-ink-body hover:bg-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-support">
              Workspace Settings
            </p>
            <div className="mt-2 space-y-0.5">
              {workspaceTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSettingsModal(true, tab)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                    activeSection === tab
                      ? 'bg-brand-select font-semibold text-ink-title'
                      : 'text-ink-body hover:bg-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          <div className="flex items-center justify-between border-b border-line-solid pb-4">
            <div>
              <h2 className="text-[18px] font-semibold text-ink-title">{activeSection}</h2>
              <p className="text-[12.5px] text-ink-support">
                Local persisted settings (no external HeyGen credentials stored)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSettingsModal(false)}
              aria-label="Close settings"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface-canvas"
            >
              <X className="h-4 w-4 text-ink-support" />
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#b91c52] text-xl font-bold text-white">
                {userInitial}
              </div>
              <div>
                <p className="text-[14px] font-semibold text-ink-title">{userDisplayName}</p>
                <p className="text-[12px] text-ink-support">{planLabel} · Local Reconstruction Profile</p>
              </div>
            </div>

            <div className="max-w-md space-y-2">
              <label className="block text-[13px] font-medium text-ink-title" htmlFor="settings-display-name">
                Display Name
              </label>
              <div className="flex gap-2">
                <input
                  id="settings-display-name"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="flex-1 rounded-xl border border-line px-3.5 py-2 text-[13.5px] outline-none focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateUserDisplayName(draftName);
                    pushToast('Profile updated', 'Saved display name to localStorage.');
                  }}
                  className="rounded-full bg-ink-title px-4 py-2 text-[13px] font-medium text-white hover:opacity-95"
                >
                  Save
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-line-solid bg-surface-canvas p-4 text-[13px] text-ink-body space-y-1">
              <p className="font-semibold text-ink-title">Two-Factor & Connected Accounts</p>
              <p>Local mock session active. Sensitive billing and real account emails are excluded by design.</p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export const CreateVideoModal: React.FC = () => {
  const navigate = useNavigate();
  const open = useHeyGenStore((s) => s.createVideoModalOpen);
  const setOpen = useHeyGenStore((s) => s.setCreateVideoModalOpen);
  const createProject = useHeyGenStore((s) => s.createProject);

  const [title, setTitle] = useState('Untitled Video');
  const [ratio, setRatio] = useState<'16:9' | '9:16'>('16:9');
  const [avatarId, setAvatarId] = useState(AVATARS_DATA[0].id);

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Create New Avatar Video" maxWidthClass="max-w-lg">
      <div className="px-6 pb-6 space-y-4">
        <div>
          <label className="block text-[13px] font-medium text-ink-title mb-1.5" htmlFor="new-video-title">
            Project Title
          </label>
          <input
            id="new-video-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-line px-3.5 py-2 text-[14px] outline-none focus:border-brand"
          />
        </div>

        <div>
          <p className="text-[13px] font-medium text-ink-title mb-1.5">Aspect Ratio</p>
          <div className="grid grid-cols-2 gap-3">
            {(['16:9', '9:16'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRatio(r)}
                className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-[13.5px] font-medium transition-colors ${
                  ratio === r
                    ? 'border-brand bg-brand-select text-ink-title'
                    : 'border-line text-ink-body hover:bg-surface-canvas'
                }`}
              >
                <Video className="h-4 w-4" />
                {r === '16:9' ? 'Landscape (16:9)' : 'Portrait (9:16)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[13px] font-medium text-ink-title mb-1.5">Starting Avatar</p>
          <div className="grid grid-cols-3 gap-2.5">
            {AVATARS_DATA.slice(0, 3).map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setAvatarId(av.id)}
                className={`rounded-2xl border p-2 text-left transition-all ${
                  avatarId === av.id ? 'border-brand ring-2 ring-brand/30' : 'border-line hover:border-line-darker'
                }`}
              >
                <img src={av.primaryImage} alt={av.name} className="h-16 w-full rounded-xl object-cover" />
                <p className="mt-1.5 text-[12.5px] font-semibold text-ink-title truncate">{av.name}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-line px-4 py-2 text-[13.5px] font-medium text-ink-body hover:bg-surface-canvas"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              createProject({ title, aspectRatio: ratio, avatarId });
              setOpen(false);
              navigate('/create-v4/draft');
            }}
            className="rounded-full bg-ink-title px-5 py-2 text-[13.5px] font-medium text-white hover:opacity-95"
          >
            Open in AI Studio
          </button>
        </div>
      </div>
    </Modal>
  );
};

export const OrbyAssistantDrawer: React.FC = () => {
  const navigate = useNavigate();
  const open = useHeyGenStore((s) => s.orbyDrawerOpen);
  const setOpen = useHeyGenStore((s) => s.setOrbyDrawerOpen);
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'orby',
      text: 'Hi! I am Orby, your local mock studio assistant. Need help drafting a video script or picking an Avatar 6 presenter?',
    },
  ]);

  if (!open) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 w-[340px] max-w-[calc(100vw-24px)] rounded-2xl border border-line-solid bg-white shadow-modal overflow-hidden">
      <div className="flex items-center justify-between bg-gradient-to-r from-brand-50 to-white px-4 py-3 border-b border-line-solid">
        <div className="flex items-center gap-2">
          <OrbyMascotIcon className="h-6 w-6" />
          <div>
            <p className="text-[13.5px] font-semibold text-ink-title">Ask Orby</p>
            <p className="text-[11px] text-ink-support">Local Mock Video Assistant</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Ask Orby"
          className="rounded-full p-1 text-ink-support hover:bg-surface-canvas"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[240px] overflow-y-auto p-3.5 space-y-2.5 text-[12.5px]">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-2xl px-3 py-2 ${
              m.from === 'orby' ? 'bg-surface-canvas text-ink-title' : 'bg-ink-title text-white ml-6'
            }`}
          >
            {m.text}
          </div>
        ))}
        <div className="pt-1 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openBlankStudio({ aspectRatio: '16:9' });
              navigate('/create-v4/draft');
            }}
            className="inline-flex items-center gap-1 rounded-full border border-brand/50 bg-brand-50/50 px-2.5 py-1 text-[11.5px] font-medium text-brand-text hover:bg-brand-50"
          >
            <Sparkles className="h-3 w-3" /> Launch AI Studio
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/avatar/templates');
            }}
            className="rounded-full border border-line px-2.5 py-1 text-[11.5px] font-medium text-ink-body hover:bg-surface-canvas"
          >
            Browse Templates
          </button>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!prompt.trim()) return;
          const userMsg = prompt.trim();
          setPrompt('');
          setMessages((prev) => [
            ...prev,
            { from: 'user', text: userMsg },
            {
              from: 'orby',
              text: `Draft idea saved! Open AI Studio and click "Script Writer" to turn "${userMsg}" into a scene script.`,
            },
          ]);
        }}
        className="flex items-center gap-2 border-t border-line-solid p-2.5"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Orby anything..."
          className="flex-1 rounded-full bg-surface-canvas px-3 py-1.5 text-[12.5px] outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (!prompt.trim()) return;
            const userMsg = prompt.trim();
            setPrompt('');
            setMessages((prev) => [
              ...prev,
              { from: 'user', text: userMsg },
              {
                from: 'orby',
                text: `Ready! Head into AI Studio to test "${userMsg}" on a live mock scene.`,
              },
            ]);
          }}
          aria-label="Send to Orby"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-title text-white"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
