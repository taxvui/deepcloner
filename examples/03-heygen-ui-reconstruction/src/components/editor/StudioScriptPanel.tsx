import React, { useRef } from 'react';
import { BookA, ChevronRight, CloudUpload, Mic, PauseCircle, Plus, Sparkles } from 'lucide-react';
import { AVATARS_DATA } from '../../data/mockData';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

const SAMPLE_SCRIPTS = [
  'Welcome to HeyGen AI Studio! Today we are walking through our latest product release and design system milestones.',
  'Notice how every scene syncs with your avatar presenter, caption preset, and responsive multi-device layout.',
  'Click Generate in the top-right bar whenever you are ready to run a local mock render preview.',
];

export const StudioScriptPanel: React.FC = () => {
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  const scenes = useHeyGenStore((s) => s.studioScenes);
  const activeSceneId = useHeyGenStore((s) => s.activeSceneId);
  const setActiveScene = useHeyGenStore((s) => s.setActiveScene);
  const updateActiveScene = useHeyGenStore((s) => s.updateActiveScene);
  const addStudioScene = useHeyGenStore((s) => s.addStudioScene);
  const setActiveRightTool = useHeyGenStore((s) => s.setActiveRightTool);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[0];

  const insertPause = () => {
    const next = `${activeScene.script}${activeScene.script.endsWith(' ') || !activeScene.script ? '' : ' '}[0.5s pause] `;
    updateActiveScene({ script: next });
  };

  return (
    <section
      aria-label="Script editor"
      className="flex w-full xl:w-[398px] lg:w-[336px] shrink-0 flex-col justify-between rounded-[16px] bg-white border border-line-solid/90 shadow-subtle overflow-hidden"
    >
      {/* Script Header (matches ai_studio_desktop_1440x900.png) */}
      <div>
        <div className="flex items-center justify-between px-5 pt-4 pb-3">
          <h2 className="text-[14.5px] font-bold text-ink-title">Script</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={insertPause}
              title="Insert 0.5s pause"
              aria-label="Add pause"
              className="flex h-7 items-center gap-1 rounded-full border border-line px-2.5 text-[11.5px] font-medium text-ink-body hover:bg-surface-canvas hover:text-ink-title"
            >
              <PauseCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Pause</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveRightTool('Brand');
                pushToast('Brand Glossary', 'Opened Brand pronunciation & kit inspector.');
              }}
              title="Brand Glossary"
              aria-label="Brand Glossary"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line-solid text-ink-body hover:bg-surface-canvas"
            >
              <BookA className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Scene Script Blocks */}
        <div className="max-h-[380px] lg:max-h-[calc(100vh-190px)] overflow-y-auto px-4 pb-4 space-y-3">
          {scenes.map((scene, idx) => {
            const isSelected = scene.id === activeScene.id;
            const av = AVATARS_DATA.find((a) => a.id === scene.avatarId) ?? AVATARS_DATA[0];

            return (
              <div
                key={scene.id}
                onClick={() => setActiveScene(scene.id)}
                className={`rounded-2xl p-2.5 transition-all ${
                  scenes.length > 1 && isSelected
                    ? 'bg-surface-canvas/75 ring-1 ring-brand/40'
                    : 'bg-white hover:bg-surface-canvas/35'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScene(scene.id);
                      setActiveRightTool('Avatar');
                    }}
                    title={`Change avatar (${av.name})`}
                    className="mt-0.5 flex items-center gap-0.5 shrink-0"
                  >
                    <img
                      src={av.looks[0]?.thumbnail ?? av.primaryImage}
                      alt={av.name}
                      className="h-6 w-6 rounded-full object-cover border border-line"
                    />
                    <ChevronRight className="h-3 w-3 text-ink-support" />
                  </button>

                  <div className="flex-1 min-w-0">
                    <textarea
                      rows={isSelected ? 3 : 2}
                      value={scene.script}
                      onFocus={() => setActiveScene(scene.id)}
                      onChange={(e) => {
                        if (!isSelected) setActiveScene(scene.id);
                        updateActiveScene({ script: e.target.value });
                      }}
                      placeholder="Type your script or use '/' for commands"
                      className="w-full resize-none bg-transparent text-[13.5px] leading-relaxed text-ink-title outline-none placeholder:text-ink-support/85"
                    />
                  </div>
                </div>

                {/* Inline Action Pills: Upload audio & Script Writer */}
                <div className="mt-2 flex flex-wrap items-center gap-2 pl-8">
                  <input
                    ref={audioInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setActiveScene(scene.id);
                        updateActiveScene({
                          script: `[Audio clip attached: ${file.name}] ${scene.script}`.trim(),
                        });
                        pushToast('Audio attached', `Linked "${file.name}" to Scene ${idx + 1}.`);
                      }
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScene(scene.id);
                      audioInputRef.current?.click();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-solid bg-white px-3 py-1 text-[12px] font-semibold text-ink-title shadow-sm hover:bg-surface-canvas"
                  >
                    <CloudUpload className="h-3.5 w-3.5 text-ink-body" />
                    Upload audio
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScene(scene.id);
                      const sample = SAMPLE_SCRIPTS[idx % SAMPLE_SCRIPTS.length];
                      updateActiveScene({ script: sample });
                      pushToast('Script Writer (Mock)', `Generated sample script for Scene ${idx + 1}.`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-solid bg-white px-3 py-1 text-[12px] font-semibold text-ink-title shadow-sm hover:bg-surface-canvas"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-ink-body" />
                    Script Writer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer: "+ Add scene" full-width pill + Mic icon */}
      <div className="flex items-center gap-2.5 border-t border-line-solid/60 px-4 py-3.5 bg-white">
        <button
          type="button"
          onClick={addStudioScene}
          className="flex h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-white text-[13px] font-semibold text-ink-title hover:bg-surface-canvas transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add scene
        </button>

        <button
          type="button"
          onClick={() => pushToast('Voice Recording', 'Browser mic capture mocked; use Upload audio or TTS script.')}
          aria-label="Record voice audio"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-body hover:bg-surface-canvas hover:text-ink-title"
        >
          <Mic className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
