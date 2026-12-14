import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Copy,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AVATARS_DATA, CAPTION_PRESETS, VOICES_DATA } from '../../data/mockData';
import { HeyGenPrismLogo } from '../ui/BrandIcons';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { useAudioPreview } from '../../hooks/useAudioPreview';

export const StudioCanvasAndTimeline: React.FC = () => {
  const scenes = useHeyGenStore((s) => s.studioScenes);
  const activeSceneId = useHeyGenStore((s) => s.activeSceneId);
  const setActiveScene = useHeyGenStore((s) => s.setActiveScene);
  const addStudioScene = useHeyGenStore((s) => s.addStudioScene);
  const duplicateStudioScene = useHeyGenStore((s) => s.duplicateStudioScene);
  const deleteStudioScene = useHeyGenStore((s) => s.deleteStudioScene);
  const aspectRatio = useHeyGenStore((s) => s.studioAspectRatio);
  const activeRightTool = useHeyGenStore((s) => s.activeRightTool);
  const activeCaptionPresetId = useHeyGenStore((s) => s.activeCaptionPresetId);
  const captionsEnabled = useHeyGenStore((s) => s.captionsEnabled);
  const canvasZoom = useHeyGenStore((s) => s.canvasZoomDisplay);
  const setCanvasZoom = useHeyGenStore((s) => s.setCanvasZoomDisplay);
  const timelineCollapsed = useHeyGenStore((s) => s.timelineCollapsed);
  const setTimelineCollapsed = useHeyGenStore((s) => s.setTimelineCollapsed);
  const isPlaying = useHeyGenStore((s) => s.isPlayingPreview);
  const setIsPlaying = useHeyGenStore((s) => s.setIsPlayingPreview);

  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState<'1x' | '1.25x' | '1.5x'>('1x');
  const [elapsedSec, setElapsedSec] = useState(0);

  const { togglePlay, stop } = useAudioPreview();

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[0];
  const avatar = AVATARS_DATA.find((a) => a.id === activeScene.avatarId) ?? AVATARS_DATA[0];
  const selectedLook =
    avatar.looks.find((l) => l.name === activeScene.lookName) ?? avatar.looks[0];
  const captionPreset = CAPTION_PRESETS.find((c) => c.id === activeCaptionPresetId);

  const totalDurationSec = scenes.reduce((acc, sc) => {
    const words = sc.script.trim().split(/\s+/).filter(Boolean).length;
    return acc + (words > 0 ? Math.max(4, Math.ceil(words * 0.45)) : 0);
  }, 0);

  useEffect(() => {
    if (!isPlaying) return;
    const maxSec = Math.max(5, totalDurationSec);
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= maxSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, totalDurationSec, setIsPlaying]);

  const fmtTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  // Observed backdrop: medium slate-gray (#a5a8af) when Avatar tool is active, soft off-white (#f3f4f6) on Elements/Captions
  const stageBackdropClass =
    activeRightTool === 'Avatar' ? 'bg-[#a5a8af]' : 'bg-[#f3f4f6]';

  const scaleFactor = Math.min(1.18, Math.max(0.68, canvasZoom / 30));

  return (
    <div className="flex flex-1 min-w-0 flex-col gap-2">
      {/* Center Video Canvas Stage */}
      <div
        className={`relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-[16px] p-4 sm:p-6 transition-colors ${stageBackdropClass}`}
      >
        <div
          style={{
            transform: `scale(${scaleFactor})`,
            borderRadius: `${activeScene.cornerRadius}px`,
            backgroundColor:
              activeScene.bgType === 'color'
                ? activeScene.bgColor
                : activeScene.bgType === 'remove'
                  ? '#e2e8f0'
                  : '#141320',
          }}
          className={`relative overflow-hidden shadow-modal transition-all duration-200 ${
            aspectRatio === '16:9'
              ? 'w-full max-w-[560px] aspect-video'
              : 'h-[360px] sm:h-[430px] aspect-[9/16]'
          }`}
        >
          {/* Optional Media Backdrop */}
          {activeScene.mediaOverlayUrl && (
            <img
              src={activeScene.mediaOverlayUrl}
              alt="Scene media backdrop"
              className="absolute inset-0 h-full w-full object-cover opacity-85"
            />
          )}

          {/* Avatar Presenter (Original full frame vs Circle PIP) */}
          {activeScene.layout === 'Circle' ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                style={{ transform: `scale(${activeScene.zoomPct / 100})` }}
                className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-4 border-brand shadow-lg"
              >
                <img
                  src={selectedLook?.thumbnail ?? avatar.primaryImage}
                  alt={avatar.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : (
            <img
              src={selectedLook?.thumbnail ?? avatar.primaryImage}
              alt={avatar.name}
              style={{
                transform: `scale(${activeScene.zoomPct / 100})`,
                opacity: activeScene.mediaOverlayUrl ? 0.88 : 1,
              }}
              className="h-full w-full object-cover transition-transform"
            />
          )}

          {/* Optional Text Overlay added from Elements tool */}
          {activeScene.textOverlay && (
            <div className="absolute top-5 inset-x-6 flex justify-center pointer-events-none">
              <div className="rounded-xl bg-black/60 px-4 py-2 text-center font-display text-[18px] sm:text-[22px] font-bold text-white backdrop-blur-sm border border-white/20">
                {activeScene.textOverlay}
              </div>
            </div>
          )}

          {/* Optional Brand Logo Overlay */}
          {activeScene.showLogoOverlay && (
            <div className="absolute top-3.5 left-4 flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 shadow">
              <HeyGenPrismLogo className="h-4 w-4" />
              <span className="text-[11px] font-extrabold text-ink-title">HeyGen</span>
            </div>
          )}

          {/* Live Captions Overlay */}
          {captionsEnabled && captionPreset && (
            <div className="absolute bottom-7 inset-x-6 flex justify-center pointer-events-none">
              <span className={`text-center drop-shadow ${captionPreset.sampleClass}`}>
                {activeScene.script.trim()
                  ? activeScene.script.trim().slice(0, 68)
                  : 'Bring your story to life'}
              </span>
            </div>
          )}

          {/* Subtle HeyGen Studio Watermark bottom-right */}
          <div className="pointer-events-none absolute bottom-2.5 right-3 text-right leading-none opacity-45">
            <span className="text-[11px] font-bold text-white">HeyGen</span>
          </div>
        </div>

        {/* Floating Bottom-Right Zoom Pill (- 30% + Fit) */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 shadow-elevated border border-line-solid text-[12px] font-semibold text-ink-title">
          <button
            type="button"
            onClick={() => setCanvasZoom(canvasZoom - 5)}
            aria-label="Zoom out canvas"
            className="text-ink-body hover:text-ink-title"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[34px] text-center">{canvasZoom}%</span>
          <button
            type="button"
            onClick={() => setCanvasZoom(canvasZoom + 5)}
            aria-label="Zoom in canvas"
            className="text-ink-body hover:text-ink-title"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <div className="h-3.5 w-px bg-line-solid" />
          <button
            type="button"
            onClick={() => setCanvasZoom(30)}
            title="Fit to screen"
            aria-label="Fit to screen"
            className="text-ink-support hover:text-ink-title"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Scene Timeline Card (matches ai_studio_desktop_1440x900.png) */}
      <section
        aria-label="Scene timeline"
        className="rounded-[16px] bg-white border border-line-solid/90 shadow-subtle px-4 py-2.5"
      >
        {/* Transport Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (isPlaying) {
                  setIsPlaying(false);
                  stop();
                } else {
                  setIsPlaying(true);
                  if (!muted) {
                    const vc = VOICES_DATA.find((v) => v.id === activeScene.voiceId) ?? VOICES_DATA[0];
                    togglePlay(
                      activeScene.id,
                      activeScene.script.trim() || `Previewing ${avatar.name} on Scene 1.`,
                      vc.pitchHz
                    );
                  }
                }
              }}
              aria-label={isPlaying ? 'Pause timeline preview' : 'Play timeline preview'}
              className="flex h-7 w-7 items-center justify-center rounded-full text-ink-title hover:bg-surface-canvas"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            </button>

            <span className="font-mono text-[12px] font-semibold text-ink-title">
              {fmtTime(elapsedSec)} <span className="text-ink-support">/ {fmtTime(totalDurationSec)}</span>
            </span>

            <button
              type="button"
              onClick={() =>
                setSpeed((s) => (s === '1x' ? '1.25x' : s === '1.25x' ? '1.5x' : '1x'))
              }
              className="rounded-full border border-line-solid px-2.5 py-0.5 text-[11.5px] font-semibold text-ink-title hover:bg-surface-canvas"
            >
              {speed} ▾
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute preview' : 'Mute preview'}
              className="flex h-7 w-7 items-center justify-center rounded-full text-ink-body hover:bg-surface-canvas"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setTimelineCollapsed(!timelineCollapsed)}
            aria-label={timelineCollapsed ? 'Expand timeline' : 'Collapse timeline'}
            className="flex h-7 w-7 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
          >
            {timelineCollapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Scene Thumbnail Strip */}
        {!timelineCollapsed && (
          <div className="mt-2.5 flex items-center gap-2.5 overflow-x-auto pb-1 pt-1 border-t border-line-solid/60">
            {scenes.map((sc, idx) => {
              const scAv = AVATARS_DATA.find((a) => a.id === sc.avatarId) ?? AVATARS_DATA[0];
              const scLook = scAv.looks.find((l) => l.name === sc.lookName) ?? scAv.looks[0];
              const active = sc.id === activeScene.id;
              const hasScript = sc.script.trim().length > 0;

              return (
                <div
                  key={sc.id}
                  onClick={() => setActiveScene(sc.id)}
                  className={`group relative h-[78px] w-[132px] shrink-0 cursor-pointer overflow-hidden rounded-[12px] border-2 transition-all ${
                    active ? 'border-ink-title shadow-sm' : 'border-transparent opacity-85 hover:opacity-100'
                  }`}
                >
                  <img
                    src={scLook?.thumbnail ?? scAv.primaryImage}
                    alt={`Scene ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />

                  {/* Scene Index Circle */}
                  <span className="absolute bottom-1.5 left-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-[10.5px] font-bold text-ink-title shadow">
                    {idx + 1}
                  </span>

                  {/* "No script" warning pill matching ai_studio_desktop_1440x900.png */}
                  {!hasScript && (
                    <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-[#fee2e2] px-2 py-0.5 text-[10px] font-semibold text-[#b91c1c] shadow-sm">
                      <AlertTriangle className="h-2.5 w-2.5" />
                      No script
                    </span>
                  )}

                  {/* Quick Duplicate / Delete on hover */}
                  <div
                    className="absolute top-1 right-1 hidden group-hover:flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => duplicateStudioScene(sc.id)}
                      aria-label={`Duplicate scene ${idx + 1}`}
                      className="rounded bg-black/65 p-1 text-white hover:bg-black"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    {scenes.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteStudioScene(sc.id)}
                        aria-label={`Delete scene ${idx + 1}`}
                        className="rounded bg-black/65 p-1 text-white hover:bg-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* "+ Add scene" Timeline Card */}
            <button
              type="button"
              onClick={addStudioScene}
              aria-label="Add scene to timeline"
              className="flex h-[78px] w-[54px] shrink-0 items-center justify-center rounded-[12px] bg-surface-canvas border border-line-solid hover:border-brand text-ink-title transition-colors"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
