import React, { useState } from 'react';
import { Copy, Edit3, MoreHorizontal, Play, Trash2 } from 'lucide-react';
import { ProjectItem } from '../../data/mockData';

interface ProjectCardProps {
  project: ProjectItem;
  viewMode: 'grid' | 'list';
  onOpen: (project: ProjectItem) => void;
  onRenameRequest: (project: ProjectItem) => void;
  onDuplicate: (project: ProjectItem) => void;
  onDeleteRequest: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  viewMode,
  onOpen,
  onRenameRequest,
  onDuplicate,
  onDeleteRequest,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const formattedDate = new Date(project.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const durationFormatted = `${Math.floor(project.durationSec / 60)}:${String(project.durationSec % 60).padStart(2, '0')}`;

  if (viewMode === 'list') {
    return (
      <div className="relative flex items-center justify-between gap-4 rounded-2xl border border-line-solid bg-white px-4 py-3 hover:border-brand/50 transition-colors">
        <div
          className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer"
          onClick={() => onOpen(project)}
        >
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-14 w-24 shrink-0 rounded-xl object-cover border border-line-solid"
          />
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold text-ink-title">{project.title}</p>
            <p className="text-[12px] text-ink-support">
              {project.type} · {project.aspectRatio} · Updated {formattedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span
            className={`hidden sm:inline-flex rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${
              project.status === 'Completed'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700'
            }`}
          >
            {project.status}
          </span>
          <span className="hidden md:inline text-[12.5px] text-ink-support w-12 text-right">
            {durationFormatted}
          </span>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={`Actions for ${project.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface-canvas text-ink-support hover:text-ink-title"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <ProjectContextMenu
                onOpen={() => {
                  setMenuOpen(false);
                  onOpen(project);
                }}
                onRename={() => {
                  setMenuOpen(false);
                  onRenameRequest(project);
                }}
                onDuplicate={() => {
                  setMenuOpen(false);
                  onDuplicate(project);
                }}
                onDelete={() => {
                  setMenuOpen(false);
                  onDeleteRequest(project);
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative rounded-[16px] border border-line-solid bg-white p-2.5 shadow-subtle hover:shadow-elevated transition-all">
      <div
        onClick={() => onOpen(project)}
        className="relative aspect-video cursor-pointer overflow-hidden rounded-[12px] bg-surface-canvas"
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-title shadow">
            <Play className="h-3.5 w-3.5 fill-current" />
            Edit in Studio
          </span>
        </div>
        <span className="absolute bottom-2 right-2 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white">
          {durationFormatted}
        </span>
        <span
          className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
            project.status === 'Completed'
              ? 'bg-emerald-500/90 text-white'
              : 'bg-white/90 text-ink-title'
          }`}
        >
          {project.status}
        </span>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0 cursor-pointer" onClick={() => onOpen(project)}>
          <p className="truncate text-[14px] font-semibold text-ink-title">{project.title}</p>
          <p className="text-[12px] text-ink-support">
            {project.folder} · {formattedDate}
          </p>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={`Actions for ${project.title}`}
            className="flex h-7 w-7 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
          {menuOpen && (
            <ProjectContextMenu
              onOpen={() => {
                setMenuOpen(false);
                onOpen(project);
              }}
              onRename={() => {
                setMenuOpen(false);
                onRenameRequest(project);
              }}
              onDuplicate={() => {
                setMenuOpen(false);
                onDuplicate(project);
              }}
              onDelete={() => {
                setMenuOpen(false);
                onDeleteRequest(project);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectContextMenu: React.FC<{
  onOpen: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}> = ({ onOpen, onRename, onDuplicate, onDelete }) => (
  <div className="absolute right-0 top-8 z-40 w-44 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-title hover:bg-surface-canvas"
    >
      <Play className="h-3.5 w-3.5 text-ink-support" />
      Open in Studio
    </button>
    <button
      type="button"
      onClick={onRename}
      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-title hover:bg-surface-canvas"
    >
      <Edit3 className="h-3.5 w-3.5 text-ink-support" />
      Rename
    </button>
    <button
      type="button"
      onClick={onDuplicate}
      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-ink-title hover:bg-surface-canvas"
    >
      <Copy className="h-3.5 w-3.5 text-ink-support" />
      Duplicate
    </button>
    <div className="my-1 h-px bg-line-solid" />
    <button
      type="button"
      onClick={onDelete}
      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-red-600 hover:bg-red-50"
    >
      <Trash2 className="h-3.5 w-3.5" />
      Delete project
    </button>
  </div>
);
