import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileAudio, Film, ImageIcon, Search, Trash2, UploadCloud } from 'lucide-react';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { SLIDE_FOCUS_1 } from './uploadFallback';

const TABS = ['My Projects', 'Avatar Video', 'Agent', 'Translations', 'Apps', 'Assets'] as const;

export const UploadsPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploads = useHeyGenStore((s) => s.uploads);
  const addUploadedAsset = useHeyGenStore((s) => s.addUploadedAsset);
  const removeUploadedAsset = useHeyGenStore((s) => s.removeUploadedAsset);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | 'image' | 'video' | 'audio'>('all');

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const isImg = file.type.startsWith('image/');
      const isVid = file.type.startsWith('video/');
      const kind: 'image' | 'video' | 'audio' = isImg ? 'image' : isVid ? 'video' : 'audio';
      const sizeKb = Math.max(1, Math.round(file.size / 1024));

      if (isImg && file.size < 2_500_000) {
        const reader = new FileReader();
        reader.onload = () => {
          addUploadedAsset({
            name: file.name,
            kind,
            sizeLabel: `${sizeKb} KB`,
            previewUrl: typeof reader.result === 'string' ? reader.result : SLIDE_FOCUS_1,
          });
        };
        reader.readAsDataURL(file);
      } else {
        addUploadedAsset({
          name: file.name,
          kind,
          sizeLabel: `${sizeKb} KB`,
          previewUrl: SLIDE_FOCUS_1,
        });
      }
    });
    pushToast('Media uploaded', `Added ${files.length} file(s) to local Assets.`);
  };

  const filtered = uploads.filter((u) => {
    if (kindFilter !== 'all' && u.kind !== kindFilter) return false;
    if (search.trim() && !u.name.toLowerCase().includes(search.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pt-6 md:pt-8 max-w-[1140px] space-y-6">
      <div className="md:pr-[148px]">
        <h1 className="font-display text-[28px] font-bold tracking-tight text-ink-title">Projects</h1>
      </div>

      {/* Toolbar matching uploads_assets_desktop_1440x900.png */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-line-solid pb-3">
        <div className="flex items-center gap-6 overflow-x-auto">
          {TABS.map((t) => {
            const active = t === 'Assets';
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  if (t !== 'Assets') navigate('/projects');
                }}
                className={`relative whitespace-nowrap pb-2.5 text-[14px] font-semibold ${
                  active ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
                }`}
              >
                {t}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex h-10 items-center gap-2 rounded-full border border-line-solid bg-white px-3.5">
            <Search className="h-4 w-4 text-ink-support" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assets..."
              className="w-36 text-[13px] outline-none"
            />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,audio/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-ink-title hover:bg-surface-canvas"
          >
            <UploadCloud className="h-4 w-4" />
            Upload
          </button>

          {(['all', 'image', 'video', 'audio'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`rounded-full px-3 py-1.5 text-[12px] font-medium capitalize ${
                kindFilter === k ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-support hover:bg-surface-canvas'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Drag & Drop Upload Banner */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-surface-canvas/70 py-7 px-4 text-center hover:border-brand transition-colors"
      >
        <UploadCloud className="h-7 w-7 text-brand-accessible" />
        <p className="mt-2 text-[13.5px] font-semibold text-ink-title">
          Click to upload or drag &amp; drop media files
        </p>
        <p className="text-[12px] text-ink-support">
          Images, video clips, or audio tracks previewed locally in browser memory
        </p>
      </div>

      {/* 3-Column Asset Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-[14px] text-ink-support">
          You haven&apos;t uploaded any matching assets yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group rounded-[16px] border border-line-solid bg-white p-2.5 shadow-subtle hover:shadow-elevated transition-all"
            >
              <div className="relative aspect-video overflow-hidden rounded-[12px] bg-[#e5e7eb]">
                <img src={item.previewUrl} alt={item.name} className="h-full w-full object-cover" />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white capitalize">
                  {item.kind === 'image' && <ImageIcon className="h-3 w-3" />}
                  {item.kind === 'video' && <Film className="h-3 w-3" />}
                  {item.kind === 'audio' && <FileAudio className="h-3 w-3" />}
                  {item.kind}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-ink-title">{item.name}</p>
                  <p className="text-[12px] text-ink-support">
                    {item.sizeLabel} · {item.uploadedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeUploadedAsset(item.id);
                    pushToast('Asset removed', item.name);
                  }}
                  aria-label={`Remove ${item.name}`}
                  className="rounded-full p-1.5 text-ink-support hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
