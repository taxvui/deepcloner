import React, { useState } from 'react';
import { MousePointerClick, Pause, Play, X } from 'lucide-react';
import { TemplateItem } from '../../data/mockData';
import { Modal } from '../ui/Modal';

interface TemplatePreviewModalProps {
  template: TemplateItem | null;
  onClose: () => void;
  onUseTemplate: (template: TemplateItem) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  onClose,
  onUseTemplate,
}) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  if (!template) return null;

  const scenes = template.scenes;
  const activeScene = scenes[activeSceneIndex] ?? scenes[0];

  return (
    <Modal
      open={true}
      onClose={() => {
        setPlaying(false);
        setActiveSceneIndex(0);
        onClose();
      }}
      maxWidthClass="max-w-[1060px]"
      hideHeader
    >
      <div className="p-5 sm:p-7 space-y-5">
        {/* Header (matches template_preview_modal_1440x900.png) */}
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-ink-title">{template.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close template preview"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main 16:9 Video Preview Stage */}
        <div className="mx-auto max-w-[680px]">
          <div className="relative aspect-video overflow-hidden rounded-[18px] border border-line-solid bg-surface-canvas shadow-subtle">
            <img
              src={activeScene.thumbnail}
              alt={activeScene.title}
              className="h-full w-full object-cover"
            />
            {playing && (
              <div className="absolute top-3 right-3 rounded-full bg-brand px-3 py-1 text-[11px] font-bold text-ink-title shadow">
                Playing Scene {activeSceneIndex + 1}...
              </div>
            )}
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? 'Pause preview' : 'Play preview'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm hover:bg-black/75"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
              </button>
              <span className="rounded-full bg-black/55 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
                0:00 / {template.durationLabel}
              </span>
            </div>
          </div>
          <p className="mt-2.5 text-center text-[12.5px] text-ink-support line-clamp-2">
            “{activeScene.script}”
          </p>
        </div>

        {/* Scene Carousel Thumbnails */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto py-1">
          {scenes.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveSceneIndex(idx)}
              className={`shrink-0 overflow-hidden rounded-[12px] border-2 transition-all ${
                activeSceneIndex === idx
                  ? 'border-brand ring-2 ring-brand/25'
                  : 'border-line-solid opacity-80 hover:opacity-100'
              }`}
            >
              <img src={sc.thumbnail} alt={sc.title} className="h-[74px] w-[132px] object-cover" />
            </button>
          ))}
        </div>

        {/* Bottom Centered Dark Pill CTA ("Create from Template") */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => onUseTemplate(template)}
            className="inline-flex items-center gap-2 rounded-full bg-ink-title px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-subtle hover:opacity-95 transition-opacity"
          >
            <MousePointerClick className="h-4 w-4" />
            Create from Template
          </button>
        </div>
      </div>
    </Modal>
  );
};
