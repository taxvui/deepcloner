import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { StudioTopBar } from '../../components/editor/StudioTopBar';
import { StudioScriptPanel } from '../../components/editor/StudioScriptPanel';
import { StudioCanvasAndTimeline } from '../../components/editor/StudioCanvasAndTimeline';
import { StudioRightInspector } from '../../components/editor/StudioRightInspector';
import { Modal } from '../../components/ui/Modal';
import { ToastContainer } from '../../components/ui/ToastContainer';
import { OrbyAssistantDrawer } from '../../components/layout/GlobalModals';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

export const AIStudioPage: React.FC = () => {
  const navigate = useNavigate();
  const scenes = useHeyGenStore((s) => s.studioScenes);
  const studioTitle = useHeyGenStore((s) => s.studioTitle);
  const commitMockGeneration = useHeyGenStore((s) => s.commitMockGeneration);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [genModalOpen, setGenModalOpen] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const canGenerate = scenes.some((s) => s.script.trim().length > 0);

  const startMockRender = () => {
    setRendering(true);
    setDone(false);
    setProgress(15);
    const t1 = window.setTimeout(() => setProgress(55), 350);
    const t2 = window.setTimeout(() => setProgress(88), 700);
    const t3 = window.setTimeout(() => {
      setProgress(100);
      setRendering(false);
      setDone(true);
      commitMockGeneration();
      pushToast('Mock video saved', `"${studioTitle}" marked Completed in Projects.`);
    }, 1050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  };

  return (
    <div className="flex min-h-screen lg:h-screen w-full flex-col bg-[#f1f2f4] overflow-x-hidden">
      <StudioTopBar
        canGenerate={canGenerate}
        onOpenGenerateModal={() => {
          setDone(false);
          setProgress(0);
          setGenModalOpen(true);
        }}
      />

      {/* Responsive Workspace:
          - Desktop/Laptop (lg+): 5-zone horizontal split [Script | Canvas+Timeline | Inspector+ToolRail]
          - Tablet (md..lg, 768x1024): Top split [Canvas+Timeline | Inspector+Vertical ToolRail], full-width Script below
          - Mobile (<md, 390x844): Stacked vertical zones */}
      <div className="flex flex-1 flex-col md:grid md:grid-cols-[minmax(0,1fr)_auto] lg:flex lg:flex-row gap-2 p-2 min-h-0">
        <div className="order-3 md:col-span-2 lg:order-1 flex">
          <StudioScriptPanel />
        </div>

        <div className="order-1 lg:order-2 flex flex-1 min-w-0">
          <StudioCanvasAndTimeline />
        </div>

        <div className="order-2 lg:order-3 flex">
          <StudioRightInspector />
        </div>
      </div>

      {/* Honest Mock Video Generation Modal */}
      <Modal
        open={genModalOpen}
        onClose={() => setGenModalOpen(false)}
        title="Generate Video (Local Mock Simulation)"
        maxWidthClass="max-w-md"
      >
        <div className="px-6 pb-6 space-y-4 text-[13.5px] text-ink-body">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 text-[12.5px] text-sky-950">
            <strong>Transparency Notice:</strong> This is a local frontend simulation using persisted mock data, not real cloud AI avatar video synthesis.
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-ink-title">{studioTitle}</p>
            <p className="text-[12.5px] text-ink-support">
              {scenes.length} scene(s) · 1080p Mock Output · Zero credits consumed
            </p>
          </div>

          {(rendering || done) && (
            <div className="space-y-2">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-canvas">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-brand transition-all duration-300"
                />
              </div>
              {done && (
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Mock generation complete! Project saved to My Projects.
                </p>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setGenModalOpen(false)}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
            >
              Close
            </button>
            {done ? (
              <button
                type="button"
                onClick={() => {
                  setGenModalOpen(false);
                  navigate('/projects');
                }}
                className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
              >
                View in Projects
              </button>
            ) : (
              <button
                type="button"
                disabled={rendering}
                onClick={startMockRender}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5 text-brand" />
                {rendering ? 'Simulating Render...' : 'Submit Mock Render'}
              </button>
            )}
          </div>
        </div>
      </Modal>

      <OrbyAssistantDrawer />
      <ToastContainer />
    </div>
  );
};
