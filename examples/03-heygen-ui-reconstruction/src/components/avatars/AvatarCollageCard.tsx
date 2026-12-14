import React from 'react';
import { Heart, Video } from 'lucide-react';
import { AvatarItem } from '../../data/mockData';

interface AvatarCollageCardProps {
  avatar: AvatarItem;
  isFavorite: boolean;
  viewMode: 'grid' | 'list';
  onSelect: (avatar: AvatarItem) => void;
  onToggleFavorite: (avatarId: string) => void;
  onUseInStudio: (avatar: AvatarItem) => void;
}

export const AvatarCollageCard: React.FC<AvatarCollageCardProps> = ({
  avatar,
  isFavorite,
  viewMode,
  onSelect,
  onToggleFavorite,
  onUseInStudio,
}) => {
  if (viewMode === 'list') {
    return (
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-line-solid bg-white p-3 hover:border-brand/60 transition-colors">
        <div
          className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer"
          onClick={() => onSelect(avatar)}
        >
          <img src={avatar.primaryImage} alt={avatar.name} className="h-14 w-14 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="text-[14.5px] font-bold text-ink-title">{avatar.name}</p>
            <p className="text-[12px] text-ink-support">
              {avatar.category} · {avatar.looksCount} looks · {avatar.tags.join(' • ')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(avatar.id)}
            aria-label={`Favorite ${avatar.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line-solid hover:bg-surface-canvas"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-ink-support'}`} />
          </button>
          <button
            type="button"
            onClick={() => onUseInStudio(avatar)}
            className="rounded-full bg-ink-title px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            Use Avatar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      {/* 3-Tile Collage Layout matching avatars_public_desktop_1440x900.png */}
      <div
        onClick={() => onSelect(avatar)}
        className="relative grid h-[236px] grid-cols-[1.55fr_1fr] grid-rows-2 gap-1 overflow-hidden rounded-[16px] bg-surface-canvas cursor-pointer border border-line-solid/80 shadow-subtle"
      >
        <div className="row-span-2 overflow-hidden">
          <img
            src={avatar.primaryImage}
            alt={avatar.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="overflow-hidden">
          <img src={avatar.secondaryTopImage} alt={`${avatar.name} look 2`} className="h-full w-full object-cover" />
        </div>
        <div className="overflow-hidden">
          <img src={avatar.secondaryBottomImage} alt={`${avatar.name} look 3`} className="h-full w-full object-cover" />
        </div>

        {/* Hover Actions Overlay */}
        <div
          className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onUseInStudio(avatar)}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink-title/90 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-sm hover:bg-ink-title"
          >
            <Video className="h-3.5 w-3.5" />
            Create video
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(avatar.id)}
            aria-label={`Favorite ${avatar.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-title shadow hover:bg-white"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between px-0.5">
        <button
          type="button"
          onClick={() => onSelect(avatar)}
          className="text-[14.5px] font-bold text-ink-title hover:text-brand-accessible"
        >
          {avatar.name}
        </button>
        <span className="text-[11.5px] text-ink-support">{avatar.looksCount} looks</span>
      </div>
    </div>
  );
};
