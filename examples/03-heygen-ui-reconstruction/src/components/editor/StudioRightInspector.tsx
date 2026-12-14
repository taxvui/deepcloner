import React, { useMemo, useState } from 'react';
import {
  Captions,
  ChevronRight,
  Image,
  Layers,
  LayoutTemplate,
  MousePointerClick,
  Music,
  Palette,
  Play,
  RefreshCw,
  Search,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserCircle2,
  Video,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import {
  AVATARS_DATA,
  CAPTION_PRESETS,
  TEMPLATES_DATA,
  VOICES_DATA,
} from '../../data/mockData';
import { HeyGenPrismLogo, PremiumDiamondIcon } from '../ui/BrandIcons';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { useAudioPreview } from '../../hooks/useAudioPreview';

const TOOLS = [
  { id: 'Avatar', label: 'Avatar', icon: UserCircle2 },
  { id: 'Brand', label: 'Brand', icon: Palette },
  { id: 'AI Tools', label: 'AI Tools', icon: Sparkles },
  { id: 'Media', label: 'Media', icon: Image },
  { id: 'Elements', label: 'Elements', icon: Shapes },
  { id: 'Music', label: 'Music', icon: Music },
  { id: 'Captions', label: 'Captions', icon: Captions },
  { id: 'Screen Recorder', label: 'Screen Recorder', icon: Video },
  { id: 'Templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'Layers', label: 'Layers', icon: Layers },
] as const;

export const StudioRightInspector: React.FC = () => {
  const scenes = useHeyGenStore((s) => s.studioScenes);
  const activeSceneId = useHeyGenStore((s) => s.activeSceneId);
  const updateActiveScene = useHeyGenStore((s) => s.updateActiveScene);
  const activeTool = useHeyGenStore((s) => s.activeRightTool);
  const setActiveTool = useHeyGenStore((s) => s.setActiveRightTool);
  const activeCaptionPresetId = useHeyGenStore((s) => s.activeCaptionPresetId);
  const setCaptionPreset = useHeyGenStore((s) => s.setCaptionPreset);
  const uploads = useHeyGenStore((s) => s.uploads);
  const brandKits = useHeyGenStore((s) => s.brandKits);
  const customVoices = useHeyGenStore((s) => s.customVoices);
  const voices = useMemo(() => [...customVoices, ...VOICES_DATA], [customVoices]);
  const fastBeta = useHeyGenStore((s) => s.fastBetaEnabled);
  const setFastBeta = useHeyGenStore((s) => s.setFastBetaEnabled);
  const createProjectFromTemplate = useHeyGenStore((s) => s.createProjectFromTemplate);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [subPicker, setSubPicker] = useState<'none' | 'avatar' | 'voice'>('none');
  const [captionSearch, setCaptionSearch] = useState('');
  const [inspectorOpen, setInspectorOpen] = useState(true);

  const { togglePlay } = useAudioPreview();

  const sceneIndex = Math.max(0, scenes.findIndex((s) => s.id === activeSceneId));
  const activeScene = scenes[sceneIndex] ?? scenes[0];
  const currentAvatar = AVATARS_DATA.find((a) => a.id === activeScene.avatarId) ?? AVATARS_DATA[0];
  const currentVoice = voices.find((v) => v.id === activeScene.voiceId) ?? voices[0];

  return (
    <div className="flex w-full lg:w-auto shrink-0 gap-1.5">
      {/* Dynamic 288px Inspector Card */}
      {inspectorOpen && (
        <aside
          aria-label="Studio inspector"
          className="flex w-full md:w-[272px] lg:w-[288px] shrink-0 flex-col rounded-[16px] bg-white border border-line-solid/90 shadow-subtle overflow-hidden"
        >
          {/* Inspector Header */}
          <div className="flex items-center justify-between px-4 pt-4 pb-2.5 border-b border-line-solid/60">
            <h2 className="text-[14px] font-bold text-ink-title truncate">
              {activeTool === 'Avatar' ? (
                <>
                  Avatar &amp; Voice <span className="font-normal text-ink-support">(Scene {sceneIndex + 1})</span>
                </>
              ) : (
                activeTool
              )}
            </h2>
            <div className="flex items-center gap-2">
              {activeTool === 'Captions' && (
                <button
                  type="button"
                  onClick={() => {
                    setCaptionPreset(null);
                    pushToast('Captions hidden', 'Removed caption style from canvas.');
                  }}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-ink-body hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove All
                </button>
              )}
              <button
                type="button"
                onClick={() => setInspectorOpen(false)}
                aria-label="Close inspector panel"
                className="rounded-full p-1 text-ink-support hover:bg-surface-canvas hover:text-ink-title"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[420px] lg:max-h-[calc(100vh-135px)]">
            {/* AVATAR & VOICE INSPECTOR (matches ai_studio_desktop_1440x900.png) */}
            {activeTool === 'Avatar' && subPicker === 'none' && (
              <>
                <div className="space-y-1.5">
                  <p className="text-[12px] font-semibold text-ink-title">Avatar</p>
                  <button
                    type="button"
                    onClick={() => setSubPicker('avatar')}
                    className="flex w-full items-center justify-between gap-2.5 rounded-2xl border border-line-solid bg-surface-canvas/70 p-2.5 hover:border-brand transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={
                          currentAvatar.looks.find((l) => l.name === activeScene.lookName)?.thumbnail ??
                          currentAvatar.primaryImage
                        }
                        alt={currentAvatar.name}
                        className="h-10 w-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-ink-title">{currentAvatar.name}</p>
                        <p className="truncate text-[11.5px] text-ink-support">{activeScene.lookName}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-ink-support shrink-0" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[12px] font-semibold text-ink-title">Voice</p>
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-line-solid bg-surface-canvas/70 px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        togglePlay(currentVoice.id, `Voice sample for ${currentVoice.name}`, currentVoice.pitchHz)
                      }
                      aria-label="Preview selected voice"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-ink-title shadow-sm hover:bg-brand-select"
                    >
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubPicker('voice')}
                      className="flex flex-1 items-center justify-between min-w-0 text-left"
                    >
                      <span className="truncate text-[13px] font-semibold text-ink-title">{currentVoice.name}</span>
                      <ChevronRight className="h-4 w-4 text-ink-support shrink-0" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[12px] font-semibold text-ink-title">Mode</p>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <select
                        aria-label="Avatar rendering mode"
                        value={activeScene.avatarMode}
                        onChange={(e) =>
                          updateActiveScene({ avatarMode: e.target.value as 'Pro' | 'Standard' | 'Lip sync' })
                        }
                        className="w-full rounded-xl border border-line-solid bg-surface-canvas/70 px-3 py-2 text-[13px] font-semibold text-ink-title outline-none focus:border-brand"
                      >
                        <option value="Pro">✦ Pro (Avatar 6)</option>
                        <option value="Standard">Standard</option>
                        <option value="Lip sync">Lip sync</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => pushToast('Advanced Avatar Settings', 'Expressiveness: Medium · Stabilization: On')}
                      aria-label="Advanced mode settings"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-solid bg-surface-canvas/70 text-ink-body hover:text-ink-title"
                    >
                      <SlidersHorizontal className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Fast Beta Toggle */}
                  <div className="flex items-center justify-between rounded-xl border border-line-solid bg-surface-canvas/50 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-title">
                      <Zap className="h-3.5 w-3.5" />
                      <span>Fast</span>
                      <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold text-brand-text">
                        Beta
                      </span>
                      <PremiumDiamondIcon className="h-3.5 w-3.5" />
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-label="Toggle Fast Beta"
                      aria-checked={fastBeta}
                      onClick={() => setFastBeta(!fastBeta)}
                      className={`relative h-5 w-9 rounded-full transition-colors ${
                        fastBeta ? 'bg-brand' : 'bg-slate-600'
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                          fastBeta ? 'translate-x-4' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Avatar Background */}
                <div className="space-y-2">
                  <p className="text-[12px] font-semibold text-ink-title">Avatar Background</p>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-ink-body">
                    <button
                      type="button"
                      onClick={() => updateActiveScene({ bgType: 'studio' })}
                      className="space-y-1"
                    >
                      <div
                        className={`flex h-12 items-center justify-center rounded-xl border border-dashed ${
                          activeScene.bgType === 'studio' ? 'border-brand bg-brand-50/40' : 'border-line'
                        }`}
                      >
                        <Wand2 className="h-4 w-4 text-ink-body" />
                      </div>
                      <span>Customize</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveScene({ bgType: 'remove' })}
                      className="space-y-1"
                    >
                      <div
                        className={`flex h-12 items-center justify-center rounded-xl border ${
                          activeScene.bgType === 'remove' ? 'border-brand bg-slate-200' : 'border-line bg-slate-100'
                        }`}
                      >
                        <UserCircle2 className="h-5 w-5 text-slate-600" />
                      </div>
                      <span>Remove</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveScene({ bgType: 'color', bgColor: '#0c4a6e' })}
                      className="space-y-1"
                    >
                      <div
                        className={`flex h-12 items-center justify-center rounded-xl border ${
                          activeScene.bgType === 'color' ? 'border-brand bg-sky-200' : 'border-line bg-sky-100/70'
                        }`}
                      >
                        <UserCircle2 className="h-5 w-5 text-white" />
                      </div>
                      <span>Color</span>
                    </button>
                  </div>
                  {activeScene.bgType === 'color' && (
                    <div className="flex items-center gap-2 pt-1">
                      {['#0c4a6e', '#1e1b4b', '#14532d', '#334155', '#7c2d12'].map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => updateActiveScene({ bgColor: hex })}
                          aria-label={`Background color ${hex}`}
                          style={{ backgroundColor: hex }}
                          className={`h-6 w-6 rounded-full border-2 ${
                            activeScene.bgColor === hex ? 'border-brand scale-110' : 'border-white'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Layout: Original | Circle */}
                <div className="space-y-2">
                  <p className="text-[12px] font-semibold text-ink-title">Layout</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Original', 'Circle'] as const).map((lay) => (
                      <button
                        key={lay}
                        type="button"
                        onClick={() => updateActiveScene({ layout: lay })}
                        className={`rounded-full border py-1.5 text-[12.5px] font-semibold transition-colors ${
                          activeScene.layout === lay
                            ? 'border-brand bg-brand-select text-ink-title'
                            : 'border-line bg-white text-ink-body hover:bg-surface-canvas'
                        }`}
                      >
                        {lay}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Radius Slider */}
                <div className="space-y-1.5">
                  <p className="text-[12px] font-semibold text-ink-title">Radius</p>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={48}
                      value={activeScene.cornerRadius}
                      onChange={(e) => updateActiveScene({ cornerRadius: Number(e.target.value) })}
                      aria-label="Canvas corner radius"
                      className="flex-1 accent-ink-title"
                    />
                    <span className="w-14 rounded-lg border border-line-solid bg-surface-canvas px-2 py-1 text-right text-[12px] font-medium text-ink-title">
                      {activeScene.cornerRadius} px
                    </span>
                  </div>
                </div>

                {/* Zoom Slider */}
                <div className="space-y-1.5">
                  <p className="text-[12px] font-semibold text-ink-title">Zoom</p>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={80}
                      max={140}
                      value={activeScene.zoomPct}
                      onChange={(e) => updateActiveScene({ zoomPct: Number(e.target.value) })}
                      aria-label="Avatar zoom percentage"
                      className="flex-1 accent-ink-title"
                    />
                    <span className="w-14 rounded-lg border border-line-solid bg-surface-canvas px-2 py-1 text-right text-[12px] font-medium text-ink-title">
                      {activeScene.zoomPct}%
                    </span>
                  </div>
                </div>

                {/* Render Scene Button (Plan-gated diamond badge) */}
                <div className="flex items-center gap-2 pt-1">
                  <PremiumDiamondIcon className="h-4 w-4 shrink-0" />
                  <button
                    type="button"
                    onClick={() =>
                      pushToast('Render Scene Preview', 'Simulated scene pre-render complete in local mock mode.')
                    }
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-surface-canvas py-2 text-[12.5px] font-semibold text-ink-body hover:text-ink-title"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Render Scene
                  </button>
                </div>
              </>
            )}

            {/* Inline Avatar Picker Sub-panel */}
            {activeTool === 'Avatar' && subPicker === 'avatar' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSubPicker('none')}
                  className="text-[12.5px] font-semibold text-brand-accessible hover:underline"
                >
                  ← Back to Avatar &amp; Voice
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  {AVATARS_DATA.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        updateActiveScene({
                          avatarId: av.id,
                          lookName: av.looks[0]?.name ?? `${av.name} Studio`,
                          voiceId: av.defaultVoiceId,
                        });
                        setSubPicker('none');
                      }}
                      className={`rounded-2xl border p-2 text-left ${
                        av.id === activeScene.avatarId ? 'border-brand bg-brand-50/30' : 'border-line-solid'
                      }`}
                    >
                      <img src={av.looks[0]?.thumbnail ?? av.primaryImage} alt={av.name} className="h-20 w-full rounded-xl object-cover" />
                      <p className="mt-1.5 text-[12.5px] font-bold text-ink-title">{av.name}</p>
                      <p className="text-[11px] text-ink-support">{av.looks.length} looks</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Inline Voice Picker Sub-panel */}
            {activeTool === 'Avatar' && subPicker === 'voice' && (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setSubPicker('none')}
                  className="text-[12.5px] font-semibold text-brand-accessible hover:underline"
                >
                  ← Back to Avatar &amp; Voice
                </button>
                {voices.map((vc) => (
                  <div
                    key={vc.id}
                    className={`flex items-center justify-between rounded-xl border p-2.5 ${
                      vc.id === activeScene.voiceId ? 'border-brand bg-brand-select/50' : 'border-line-solid'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        updateActiveScene({ voiceId: vc.id });
                        setSubPicker('none');
                      }}
                      className="text-left min-w-0 flex-1"
                    >
                      <p className="truncate text-[12.5px] font-semibold text-ink-title">{vc.name}</p>
                      <p className="truncate text-[11px] text-ink-support">{vc.language}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePlay(vc.id, `Hello from ${vc.name}`, vc.pitchHz)}
                      aria-label={`Play ${vc.name}`}
                      className="ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-surface-canvas"
                    >
                      <Play className="h-3 w-3 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* ELEMENTS PANEL (matches ai_studio_elements_panel_1440x900.png) */}
            {activeTool === 'Elements' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[12.5px] font-semibold text-ink-title">Text</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveScene({
                          textOverlay: activeScene.textOverlay ? '' : 'Avatar 6 Keynote Title',
                        })
                      }
                      className="rounded-xl border border-line-solid bg-white py-3 text-[14px] font-extrabold text-ink-title hover:border-brand"
                    >
                      Title
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveScene({
                          textOverlay: activeScene.textOverlay ? '' : 'Key takeaway point',
                        })
                      }
                      className="rounded-xl border border-line-solid bg-white py-3 text-[13.5px] font-normal text-ink-body hover:border-brand"
                    >
                      Text
                    </button>
                  </div>
                  {activeScene.textOverlay && (
                    <input
                      type="text"
                      value={activeScene.textOverlay}
                      onChange={(e) => updateActiveScene({ textOverlay: e.target.value })}
                      placeholder="Edit canvas overlay text..."
                      className="w-full rounded-xl border border-brand px-3 py-1.5 text-[12.5px] outline-none"
                    />
                  )}
                </div>

                <div className="space-y-2.5">
                  <p className="text-[12.5px] font-semibold text-ink-title">Logos</p>
                  <button
                    type="button"
                    onClick={() => updateActiveScene({ showLogoOverlay: !activeScene.showLogoOverlay })}
                    className={`flex w-full items-center justify-center gap-3 rounded-2xl border p-4 bg-surface-canvas/60 hover:border-brand transition-all ${
                      activeScene.showLogoOverlay ? 'border-brand ring-1 ring-brand/30' : 'border-line-solid'
                    }`}
                  >
                    <span className="font-display text-[28px] font-black leading-none text-black text-right">
                      Hey
                      <br />
                      Gen
                    </span>
                    <HeyGenPrismLogo className="h-11 w-11" />
                  </button>

                  <button
                    type="button"
                    onClick={() => updateActiveScene({ showLogoOverlay: !activeScene.showLogoOverlay })}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line-solid p-3 bg-white hover:border-brand"
                  >
                    <span className="font-display text-[22px] font-black text-black">HeyGen</span>
                    <HeyGenPrismLogo className="h-7 w-7" />
                  </button>

                  <button
                    type="button"
                    onClick={() => updateActiveScene({ showLogoOverlay: !activeScene.showLogoOverlay })}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl border border-line-solid p-4 bg-[#f3f4f6] hover:border-brand"
                  >
                    <span className="font-display text-[26px] font-black leading-none text-white drop-shadow-sm text-right">
                      Hey
                      <br />
                      Gen
                    </span>
                    <HeyGenPrismLogo className="h-10 w-10 opacity-75" />
                  </button>

                  <button
                    type="button"
                    onClick={() => updateActiveScene({ showLogoOverlay: !activeScene.showLogoOverlay })}
                    className="flex w-full items-center justify-center rounded-2xl border border-line-solid p-5 bg-[#f7f8fa] hover:border-brand"
                  >
                    <HeyGenPrismLogo className="h-14 w-14 opacity-30" />
                  </button>
                </div>
              </div>
            )}

            {/* CAPTIONS PANEL (matches ai_studio_captions_panel_1440x900.png) */}
            {activeTool === 'Captions' && (
              <div className="space-y-3.5">
                <div className="flex items-center gap-5 border-b border-line-solid text-[13px] font-semibold">
                  <span className="relative pb-2 text-ink-title">
                    Style
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand" />
                  </span>
                  <span className="pb-2 text-ink-support">Customize</span>
                </div>

                <button
                  type="button"
                  onClick={() => setCaptionPreset('cap-brand')}
                  className={`relative flex h-16 w-full items-center justify-center rounded-2xl bg-[#1e2430] text-white font-semibold text-[13.5px] ${
                    activeCaptionPresetId === 'cap-brand' ? 'ring-2 ring-brand' : ''
                  }`}
                >
                  Brand
                  <span className="absolute top-1.5 right-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-ink-title">
                    Brand
                  </span>
                </button>

                <div className="flex h-8 items-center gap-2 rounded-full border border-line px-3">
                  <Search className="h-3.5 w-3.5 text-ink-support" />
                  <input
                    type="text"
                    value={captionSearch}
                    onChange={(e) => setCaptionSearch(e.target.value)}
                    placeholder="Search styles"
                    className="w-full text-[12px] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {CAPTION_PRESETS.slice(1)
                    .filter((c) => c.badge.toLowerCase().includes(captionSearch.toLowerCase()))
                    .map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setCaptionPreset(preset.id)}
                        className={`relative flex h-20 flex-col items-center justify-center rounded-xl border p-2 overflow-hidden transition-all ${
                          preset.darkCard ? 'bg-[#1e2430] border-slate-700' : 'bg-white border-line-solid'
                        } ${activeCaptionPresetId === preset.id ? 'ring-2 ring-brand' : ''}`}
                      >
                        <span className="absolute top-1.5 right-1.5 rounded-md bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-ink-title shadow-sm max-w-[90%] truncate">
                          {preset.badge}
                        </span>
                        <span className="mt-3 text-center leading-tight">
                          <span className={preset.sampleClass}>{preset.name.slice(0, 18)}</span>
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* MEDIA PANEL */}
            {activeTool === 'Media' && (
              <div className="space-y-3">
                <p className="text-[12px] text-ink-support">
                  Click an asset to toggle it as Scene {sceneIndex + 1}&apos;s backdrop.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {uploads.map((up) => (
                    <button
                      key={up.id}
                      type="button"
                      onClick={() =>
                        updateActiveScene({
                          mediaOverlayUrl: activeScene.mediaOverlayUrl === up.previewUrl ? undefined : up.previewUrl,
                        })
                      }
                      className={`overflow-hidden rounded-xl border text-left ${
                        activeScene.mediaOverlayUrl === up.previewUrl ? 'border-brand ring-2 ring-brand/30' : 'border-line-solid'
                      }`}
                    >
                      <img src={up.previewUrl} alt={up.name} className="h-20 w-full object-cover" />
                      <p className="truncate p-1.5 text-[11px] font-medium text-ink-title">{up.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* BRAND PANEL */}
            {activeTool === 'Brand' && (
              <div className="space-y-3">
                {brandKits.map((bk) => (
                  <div key={bk.id} className="rounded-2xl border border-line-solid p-3 space-y-2.5">
                    <p className="text-[13px] font-bold text-ink-title">{bk.name}</p>
                    <p className="text-[11.5px] text-ink-support">Heading: {bk.headingFont}</p>
                    <div className="flex items-center gap-2">
                      {bk.colors.map((hex, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => updateActiveScene({ bgType: 'color', bgColor: hex })}
                          style={{ backgroundColor: hex }}
                          className="h-7 w-7 rounded-full border border-line shadow-sm"
                          title={`Apply ${hex} to scene background`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TEMPLATES PANEL */}
            {activeTool === 'Templates' && (
              <div className="space-y-3">
                {TEMPLATES_DATA.slice(0, 4).map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      createProjectFromTemplate(tpl);
                      pushToast('Template applied', `Loaded "${tpl.title}" scenes.`);
                    }}
                    className="w-full overflow-hidden rounded-2xl border border-line-solid text-left hover:border-brand"
                  >
                    <img src={tpl.thumbnail} alt={tpl.title} className="h-24 w-full object-cover" />
                    <div className="p-2">
                      <p className="text-[12.5px] font-semibold text-ink-title truncate">{tpl.title}</p>
                      <p className="text-[11px] text-ink-support">{tpl.scenes.length} scene(s)</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* AI TOOLS / MUSIC / SCREEN RECORDER / LAYERS / INTERACTIVITY */}
            {!['Avatar', 'Elements', 'Captions', 'Media', 'Brand', 'Templates'].includes(activeTool) && (
              <div className="rounded-2xl border border-line-solid bg-surface-canvas p-4 space-y-2.5 text-[12.5px] text-ink-body">
                <p className="font-bold text-ink-title">{activeTool}</p>
                {activeTool === 'Layers' ? (
                  <ul className="space-y-1.5 text-[12px]">
                    <li className="rounded-lg bg-white px-2.5 py-1.5 border border-line-solid">
                      1. Avatar: {currentAvatar.name} ({activeScene.layout})
                    </li>
                    {activeScene.textOverlay && (
                      <li className="rounded-lg bg-white px-2.5 py-1.5 border border-line-solid">
                        2. Text: {activeScene.textOverlay}
                      </li>
                    )}
                    {activeScene.showLogoOverlay && (
                      <li className="rounded-lg bg-white px-2.5 py-1.5 border border-line-solid">
                        3. Logo: HeyGen Prism
                      </li>
                    )}
                    {activeCaptionPresetId !== null && (
                      <li className="rounded-lg bg-white px-2.5 py-1.5 border border-line-solid">
                        4. Captions: Active
                      </li>
                    )}
                  </ul>
                ) : activeTool === 'Interactivity' ? (
                  <p>
                    Branching quizzes and clickable video hotspots carry a plan-gated badge (<code className="font-mono">PLAN_GATED</code>) on Free accounts.
                  </p>
                ) : (
                  <p>
                    Interactive mock studio panel for <strong>{activeTool}</strong>. Use Script Writer, Elements, Media, or Captions to compose Scene {sceneIndex + 1}.
                  </p>
                )}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Far-Right 64px Vertical Editor Tool Rail (11 tools matching ai_studio_desktop_1440x900.png) */}
      <nav
        aria-label="Editor tools"
        className="flex w-full md:w-[64px] shrink-0 flex-row md:flex-col items-center justify-between overflow-x-auto md:overflow-y-auto rounded-[16px] bg-white border border-line-solid/90 py-2 px-2 md:px-1 shadow-subtle select-none"
      >
        <div className="flex flex-row md:flex-col items-center gap-1.5">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const active = activeTool === tool.id && inspectorOpen;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  setSubPicker('none');
                  setActiveTool(tool.id);
                  setInspectorOpen(true);
                }}
                className="flex min-w-[54px] md:min-w-0 md:w-full flex-col items-center gap-1 py-1 text-center"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                    active ? 'bg-[#18181b] text-white shadow-sm' : 'text-ink-title hover:bg-surface-canvas'
                  }`}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                </span>
                <span className="text-[10px] leading-[12px] font-medium text-ink-body">{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Interactivity Tool with Premium Diamond Badge */}
        <button
          type="button"
          onClick={() => {
            setActiveTool('Interactivity');
            setInspectorOpen(true);
          }}
          className="relative flex min-w-[60px] lg:min-w-0 lg:w-full flex-col items-center gap-1 pt-2 lg:border-t border-line-solid text-center"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-brand/60 bg-brand-50/40 text-ink-title">
            <MousePointerClick className="h-4 w-4" />
            <span className="absolute -top-1 -right-1">
              <PremiumDiamondIcon className="h-3.5 w-3.5" />
            </span>
          </span>
          <span className="text-[9.5px] font-medium text-ink-body">Interactivity</span>
        </button>
      </nav>
    </div>
  );
};
