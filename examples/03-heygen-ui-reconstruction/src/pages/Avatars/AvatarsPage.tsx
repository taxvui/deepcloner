import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  AudioLines,
  ChevronRight,
  Filter,
  Heart,
  LayoutGrid,
  List,
  MoreHorizontal,
  Play,
  Search,
  UserPlus,
  Video,
} from 'lucide-react';
import { AVATARS_DATA, AvatarLook, VOICES_DATA } from '../../data/mockData';
import { AvatarCollageCard } from '../../components/avatars/AvatarCollageCard';
import { Modal } from '../../components/ui/Modal';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { useAudioPreview } from '../../hooks/useAudioPreview';

const CATEGORIES = ['All', 'Professional', 'Lifestyle', 'UGC', 'Community', 'Favorites'] as const;

export const AvatarsPage: React.FC = () => {
  const navigate = useNavigate();
  const { avatarId } = useParams<{ avatarId?: string }>();

  const favoriteIds = useHeyGenStore((s) => s.favoriteAvatarIds);
  const toggleFavorite = useHeyGenStore((s) => s.toggleFavoriteAvatar);
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [activeTab, setActiveTab] = useState<'my' | 'public'>('public');
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [genderFilter, setGenderFilter] = useState<'All' | 'Female' | 'Male'>('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const [voicesModalOpen, setVoicesModalOpen] = useState(false);
  const [previewLook, setPreviewLook] = useState<AvatarLook | null>(null);
  const [newAvatarModalOpen, setNewAvatarModalOpen] = useState(false);

  const { playingId, togglePlay } = useAudioPreview();

  const detailAvatar = avatarId ? AVATARS_DATA.find((a) => a.id === avatarId) : undefined;

  const filteredAvatars = useMemo(() => {
    return AVATARS_DATA.filter((av) => {
      if (activeCategory === 'Favorites' && !favoriteIds.includes(av.id)) return false;
      if (activeCategory !== 'All' && activeCategory !== 'Favorites' && av.category !== activeCategory) {
        return false;
      }
      if (genderFilter !== 'All' && av.gender !== genderFilter) return false;
      if (searchQuery.trim() && !av.name.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [activeCategory, genderFilter, searchQuery, favoriteIds]);

  // Avatar Detail View (/avatar/my-avatars/:avatarId — matches avatar_detail_desktop_1440x900.png)
  if (detailAvatar) {
    const isFav = favoriteIds.includes(detailAvatar.id);
    const defaultVoice = VOICES_DATA.find((v) => v.id === detailAvatar.defaultVoiceId) ?? VOICES_DATA[0];

    return (
      <div className="pt-8 max-w-[1100px] space-y-6">
        <div className="flex flex-wrap items-center gap-4 border-b border-line-solid pb-6 md:pr-36">
          <button
            type="button"
            onClick={() => navigate('/avatar/my-avatars')}
            aria-label="Back to avatars"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-solid bg-white hover:bg-surface-canvas"
          >
            <ArrowLeft className="h-4 w-4 text-ink-title" />
          </button>

          <img
            src={detailAvatar.primaryImage}
            alt={detailAvatar.name}
            className="h-20 w-20 rounded-full object-cover border border-line-solid"
          />

          <div className="space-y-2">
            <h1 className="font-display text-[28px] font-bold text-ink-title leading-tight">
              {detailAvatar.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setVoicesModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-title hover:bg-surface-canvas"
              >
                <AudioLines className="h-3.5 w-3.5" />
                {detailAvatar.name}&apos;s voices
                <ChevronRight className="h-3.5 w-3.5 text-ink-support" />
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(detailAvatar.id)}
                aria-label="Favorite avatar"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white hover:bg-surface-canvas"
              >
                <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-ink-body'}`} />
              </button>
              <button
                type="button"
                onClick={() => {
                  openBlankStudio({ avatarId: detailAvatar.id });
                  navigate('/create-v4/draft');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-title px-4 py-1.5 text-[13px] font-semibold text-white"
              >
                <Video className="h-3.5 w-3.5" />
                Use in AI Studio
              </button>
              <button
                type="button"
                onClick={() => pushToast('Avatar ID copied', detailAvatar.id)}
                aria-label="More avatar actions"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white hover:bg-surface-canvas"
              >
                <MoreHorizontal className="h-4 w-4 text-ink-body" />
              </button>
            </div>
          </div>
        </div>

        <p className="text-[13.5px] font-semibold text-ink-title">{detailAvatar.looks.length} looks</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {detailAvatar.looks.map((look) => (
            <div
              key={look.id}
              onClick={() => setPreviewLook(look)}
              className="group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-[18px] border border-line-solid bg-surface-canvas"
            >
              <img
                src={look.thumbnail}
                alt={look.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                <span className="text-[13.5px] font-semibold truncate">{look.name}</span>
                <span className="rounded-full bg-white/20 p-1.5 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-opacity">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Look Preview Modal */}
        <Modal
          open={previewLook !== null}
          onClose={() => setPreviewLook(null)}
          title={previewLook?.name}
          maxWidthClass="max-w-2xl"
        >
          {previewLook && (
            <div className="px-6 pb-6 space-y-4">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-line-solid bg-black">
                <img src={previewLook.thumbnail} alt={previewLook.name} className="h-full w-full object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                  0:00 / 0:04 · {previewLook.environment}
                </span>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewLook(null)}
                  className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openBlankStudio({
                      avatarId: detailAvatar.id,
                      lookName: previewLook.name,
                    });
                    setPreviewLook(null);
                    navigate('/create-v4/draft');
                  }}
                  className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
                >
                  Use in a video
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Avatar Voices Modal */}
        <Modal
          open={voicesModalOpen}
          onClose={() => setVoicesModalOpen(false)}
          title={`${detailAvatar.name}'s Voices`}
          maxWidthClass="max-w-lg"
        >
          <div className="px-6 pb-6 space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-line-solid p-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    togglePlay(defaultVoice.id, `Hello, I am ${detailAvatar.name}. Ready to record your script.`, defaultVoice.pitchHz)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-canvas text-ink-title hover:bg-brand-select"
                >
                  <Play className="h-4 w-4 fill-current" />
                </button>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink-title">{defaultVoice.name}</p>
                  <p className="text-[12px] text-ink-support">
                    {defaultVoice.language} • {defaultVoice.tags.slice(0, 4).join(', ')}
                  </p>
                </div>
              </div>
              {playingId === defaultVoice.id && (
                <span className="text-[11px] font-semibold text-brand-accessible">Playing...</span>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setVoicesModalOpen(false)}
                className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div className="pt-6 md:pt-7 max-w-[1140px] space-y-5">
      {/* Top Tabs (My Avatars | Public Avatars) + "+ New Avatar" Pill CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 md:pr-[148px]">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('my')}
            className={`relative pb-2 text-[19px] font-bold transition-colors ${
              activeTab === 'my' ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
            }`}
          >
            My Avatars
            {activeTab === 'my' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('public')}
            className={`relative pb-2 text-[19px] font-bold transition-colors ${
              activeTab === 'public' ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
            }`}
          >
            Public Avatars
            {activeTab === 'public' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setNewAvatarModalOpen(true)}
          className="inline-flex h-[40px] items-center gap-2 rounded-full bg-ink-title px-5 text-[13.5px] font-semibold text-white shadow-subtle hover:opacity-95"
        >
          <UserPlus className="h-4 w-4" />
          New Avatar
        </button>
      </div>

      {activeTab === 'my' ? (
        <div className="rounded-[24px] border border-line-solid bg-surface-canvas p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-display text-[22px] font-bold text-ink-title">Create your first avatar</h2>
          <p className="mx-auto max-w-md text-[13.5px] text-ink-support">
            Record a 2-minute webcam clip or upload studio footage to build a personal digital twin, or start immediately with Public Avatars.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setNewAvatarModalOpen(true)}
              className="rounded-full bg-ink-title px-5 py-2.5 text-[13.5px] font-semibold text-white"
            >
              Create avatar
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('public')}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink-title hover:bg-white/80"
            >
              Explore Public Avatars
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Search + Filters + Grid/List Toggle Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="flex h-[36px] flex-1 items-center gap-2.5 rounded-full border border-line bg-white px-4 focus-within:border-brand">
              <Search className="h-4 w-4 text-ink-support shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-ink-support"
              />
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setFilterOpen((v) => !v)}
                  className={`inline-flex h-[36px] items-center gap-1.5 rounded-full border bg-white px-4 text-[13px] font-medium ${
                    genderFilter !== 'All' ? 'border-brand text-brand-accessible' : 'border-line text-ink-title'
                  }`}
                >
                  <Filter className="h-3.5 w-3.5" />
                  Filters {genderFilter !== 'All' ? `(${genderFilter})` : ''}
                </button>
                {filterOpen && (
                  <div className="absolute right-0 top-11 z-40 w-44 rounded-2xl border border-line-solid bg-white p-1.5 shadow-elevated text-[13px]">
                    {(['All', 'Female', 'Male'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setGenderFilter(g);
                          setFilterOpen(false);
                        }}
                        className={`w-full rounded-xl px-3 py-2 text-left ${
                          genderFilter === g ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                        }`}
                      >
                        {g === 'All' ? 'All Genders' : g}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="inline-flex h-[36px] items-center rounded-full border border-line bg-surface-canvas p-0.5 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium ${
                    viewMode === 'grid' ? 'bg-white text-ink-title shadow-sm' : 'text-ink-support'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium ${
                    viewMode === 'list' ? 'bg-white text-ink-title shadow-sm' : 'text-ink-support'
                  }`}
                >
                  <List className="h-3.5 w-3.5" /> List
                </button>
              </div>
            </div>
          </div>

          {/* Category Pills Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-full border px-3.5 py-1 text-[12.5px] font-medium transition-colors ${
                    active
                      ? 'border-brand bg-brand-select font-semibold text-ink-title'
                      : 'border-line-solid bg-white text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Avatar Gallery */}
          {filteredAvatars.length === 0 ? (
            <div className="py-16 text-center text-[14px] text-ink-support">
              No avatars match your current search or filter.
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-1'
                  : 'flex flex-col gap-3 pt-1'
              }
            >
              {filteredAvatars.map((av) => (
                <AvatarCollageCard
                  key={av.id}
                  avatar={av}
                  isFavorite={favoriteIds.includes(av.id)}
                  viewMode={viewMode}
                  onSelect={(selected) => navigate(`/avatar/my-avatars/${selected.id}`)}
                  onToggleFavorite={toggleFavorite}
                  onUseInStudio={(selected) => {
                    openBlankStudio({ avatarId: selected.id });
                    pushToast('Avatar selected', `Loaded ${selected.name} in AI Studio.`);
                    navigate('/create-v4/draft');
                  }}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* New Avatar Mock Onboarding Modal */}
      <Modal
        open={newAvatarModalOpen}
        onClose={() => setNewAvatarModalOpen(false)}
        title="Create Custom Avatar (Mock Flow)"
        maxWidthClass="max-w-md"
      >
        <div className="px-6 pb-6 space-y-4 text-[13.5px] text-ink-body">
          <p>
            Custom avatar training requires live video capture & cloud GPU processing. In this local frontend reconstruction, you can select any of the 6 multi-look Public Avatars for full AI Studio editing.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setNewAvatarModalOpen(false);
                setActiveTab('public');
              }}
              className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
            >
              Browse Public Avatars
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
