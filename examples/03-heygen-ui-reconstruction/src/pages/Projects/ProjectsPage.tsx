import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowDownWideNarrow, Filter, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { EmptyBoxIllustration } from '../../components/ui/BrandIcons';
import { Modal } from '../../components/ui/Modal';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { ProjectItem } from '../../data/mockData';

const TABS = ['My Projects', 'Avatar Video', 'Agent', 'Translations', 'Apps', 'Assets'] as const;

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const folderFilter = searchParams.get('folder');

  const projects = useHeyGenStore((s) => s.projects);
  const openProjectInStudio = useHeyGenStore((s) => s.openProjectInStudio);
  const renameProject = useHeyGenStore((s) => s.renameProject);
  const duplicateProject = useHeyGenStore((s) => s.duplicateProject);
  const deleteProject = useHeyGenStore((s) => s.deleteProject);
  const setCreateVideoModalOpen = useHeyGenStore((s) => s.setCreateVideoModalOpen);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('My Projects');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Draft'>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'updated' | 'created'>('updated');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [viewDropdownOpen, setViewDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const [renamingProject, setRenamingProject] = useState<ProjectItem | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [deletingProject, setDeletingProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        if (folderFilter && p.folder !== folderFilter) return false;
        if (activeTab !== 'My Projects' && activeTab !== 'Assets' && p.type !== activeTab) return false;
        if (statusFilter !== 'All' && p.status !== statusFilter) return false;
        if (searchQuery.trim() && !p.title.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const ta = new Date(sortBy === 'updated' ? a.updatedAt : a.createdAt).getTime();
        const tb = new Date(sortBy === 'updated' ? b.updatedAt : b.createdAt).getTime();
        return sortDir === 'desc' ? tb - ta : ta - tb;
      });
  }, [projects, folderFilter, activeTab, statusFilter, searchQuery, sortBy, sortDir]);

  return (
    <div className="pt-6 md:pt-8 max-w-[1140px]">
      {/* Page Title Row */}
      <div className="flex items-center justify-between gap-4 md:pr-[148px]">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-[28px] font-bold tracking-tight text-ink-title">
            {folderFilter ? folderFilter : 'Projects'}
          </h1>
          {folderFilter && (
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="rounded-full bg-surface-canvas px-2.5 py-1 text-xs font-medium text-ink-support hover:text-ink-title"
            >
              Clear folder ×
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCreateVideoModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink-title px-4 py-2 text-[13px] font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          New Video
        </button>
      </div>

      {/* Tabs + Circular Action Controls Toolbar (matches projects_desktop_1440x900.png) */}
      <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-line-solid pb-3">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  if (tab === 'Assets') {
                    navigate('/projects/assets');
                    return;
                  }
                  setActiveTab(tab);
                }}
                className={`relative whitespace-nowrap pb-2.5 text-[14px] font-semibold transition-colors ${
                  active ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
                }`}
              >
                {tab}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Circular Controls: Search, Filter, View, Sort */}
        <div className="flex items-center gap-2.5 self-end lg:self-auto">
          {searchOpen ? (
            <div className="flex h-10 items-center gap-1.5 rounded-full border border-brand bg-white px-3">
              <Search className="h-4 w-4 text-ink-support" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="w-36 sm:w-44 text-[13px] outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Clear project search"
                className="text-ink-support hover:text-ink-title"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-solid bg-white text-ink-title hover:bg-surface-canvas"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          {/* Filter Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setFilterDropdownOpen((v) => !v);
                setViewDropdownOpen(false);
                setSortDropdownOpen(false);
              }}
              aria-label="Filter projects"
              className={`flex h-10 w-10 items-center justify-center rounded-full border bg-white hover:bg-surface-canvas ${
                statusFilter !== 'All' ? 'border-brand text-brand-accessible' : 'border-line-solid text-ink-title'
              }`}
            >
              <Filter className="h-4 w-4" />
            </button>
            {filterDropdownOpen && (
              <div className="absolute right-0 top-12 z-40 w-48 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
                <p className="px-3 py-1.5 text-[11px] font-semibold uppercase text-ink-support">Filters</p>
                {(['All', 'Completed', 'Draft'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st);
                      setFilterDropdownOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 ${
                      statusFilter === st ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                    }`}
                  >
                    <span>{st === 'All' ? 'All Videos' : st === 'Completed' ? 'Completed Videos' : 'Drafts & Proofreads'}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View Mode Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setViewDropdownOpen((v) => !v);
                setFilterDropdownOpen(false);
                setSortDropdownOpen(false);
              }}
              aria-label="Switch view mode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-solid bg-white text-ink-title hover:bg-surface-canvas"
            >
              {viewMode === 'grid' ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
            </button>
            {viewDropdownOpen && (
              <div className="absolute right-0 top-12 z-40 w-40 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('grid');
                    setViewDropdownOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 ${
                    viewMode === 'grid' ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" /> Grid View
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('list');
                    setViewDropdownOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 ${
                    viewMode === 'list' ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  <List className="h-3.5 w-3.5" /> List View
                </button>
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSortDropdownOpen((v) => !v);
                setFilterDropdownOpen(false);
                setViewDropdownOpen(false);
              }}
              aria-label="Sort projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-solid bg-white text-ink-title hover:bg-surface-canvas"
            >
              <ArrowDownWideNarrow className="h-4 w-4" />
            </button>
            {sortDropdownOpen && (
              <div className="absolute right-0 top-12 z-40 w-48 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setSortBy('updated');
                    setSortDropdownOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left ${
                    sortBy === 'updated' ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  By Last Modified
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSortBy('created');
                    setSortDropdownOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left ${
                    sortBy === 'created' ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  By Creation Date
                </button>
                <div className="my-1 h-px bg-line-solid" />
                <button
                  type="button"
                  onClick={() => {
                    setSortDir('desc');
                    setSortDropdownOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left ${
                    sortDir === 'desc' ? 'font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  Descending
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSortDir('asc');
                    setSortDropdownOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left ${
                    sortDir === 'asc' ? 'font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  Ascending
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project Grid / List OR Exact Cyan-Box Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 text-center">
          <EmptyBoxIllustration className="h-24 w-28" />
          <p className="mt-4 text-[14px] font-medium text-ink-support">
            {searchQuery || statusFilter !== 'All'
              ? 'No videos match your current filter'
              : 'You have not created any videos yet'}
          </p>
          <button
            type="button"
            onClick={() => setCreateVideoModalOpen(true)}
            className="mt-4 rounded-full border border-line px-4 py-2 text-[13px] font-semibold text-ink-title hover:bg-surface-canvas"
          >
            + Create new video
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
              : 'mt-6 flex flex-col gap-3'
          }
        >
          {filteredProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              viewMode={viewMode}
              onOpen={(p) => {
                openProjectInStudio(p.id);
                navigate('/create-v4/draft');
              }}
              onRenameRequest={(p) => {
                setRenamingProject(p);
                setRenameDraft(p.title);
              }}
              onDuplicate={(p) => {
                duplicateProject(p.id);
                pushToast('Project duplicated', `Created "${p.title} (Copy)"`);
              }}
              onDeleteRequest={(p) => setDeletingProject(p)}
            />
          ))}
        </div>
      )}

      {/* Rename Project Modal */}
      <Modal
        open={renamingProject !== null}
        onClose={() => setRenamingProject(null)}
        title="Rename Project"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (renamingProject && renameDraft.trim()) {
              renameProject(renamingProject.id, renameDraft);
              pushToast('Project renamed', `Updated title to "${renameDraft.trim()}"`);
              setRenamingProject(null);
            }
          }}
          className="px-6 pb-6 space-y-4"
        >
          <input
            type="text"
            autoFocus
            value={renameDraft}
            onChange={(e) => setRenameDraft(e.target.value)}
            className="w-full rounded-xl border border-line px-3.5 py-2 text-[14px] outline-none focus:border-brand"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRenamingProject(null)}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Project Confirmation Modal */}
      <Modal
        open={deletingProject !== null}
        onClose={() => setDeletingProject(null)}
        title="Delete Project?"
        maxWidthClass="max-w-md"
      >
        <div className="px-6 pb-6 space-y-4">
          <p className="text-[13.5px] text-ink-body">
            Are you sure you want to delete{' '}
            <strong className="text-ink-title">{deletingProject?.title}</strong>? This removes it from your local workspace.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeletingProject(null)}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (deletingProject) {
                  deleteProject(deletingProject.id);
                  pushToast('Project deleted', `Removed "${deletingProject.title}"`);
                  setDeletingProject(null);
                }
              }}
              className="rounded-full bg-red-600 px-5 py-2 text-[13px] font-semibold text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
