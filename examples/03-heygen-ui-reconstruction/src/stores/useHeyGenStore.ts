import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  AVATARS_DATA,
  BrandKit,
  createDefaultStudioScene,
  INITIAL_BRAND_KITS,
  INITIAL_PROJECTS,
  INITIAL_UPLOADS,
  INTEGRATIONS_DATA,
  ProjectItem,
  StudioScene,
  TemplateItem,
  UploadedAsset,
  VOICES_DATA,
  VoiceItem,
} from '../data/mockData';
import { STUDIO_DARK_STAGE_ANNIE } from '../data/visualAssets';
import { safeLocalStorage } from '../services/storageService';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface HeyGenState {
  // User & Shell UI state
  userDisplayName: string;
  userInitial: string;
  planLabel: string;
  announcementDismissed: boolean;
  secondaryNavCollapsed: boolean;
  mobileNavOpen: boolean;
  settingsModalOpen: boolean;
  settingsActiveSection: string;
  orbyDrawerOpen: boolean;
  createVideoModalOpen: boolean;

  // Collections
  projects: ProjectItem[];
  folders: string[];
  favoriteAvatarIds: string[];
  customVoices: VoiceItem[];
  uploads: UploadedAsset[];
  brandKits: BrandKit[];
  connectedIntegrationIds: string[];

  // AI Studio Active Draft State
  studioProjectId: string | null;
  studioTitle: string;
  studioAspectRatio: '16:9' | '9:16';
  studioScenes: StudioScene[];
  activeSceneId: string;
  activeRightTool:
    | 'Avatar'
    | 'Brand'
    | 'AI Tools'
    | 'Media'
    | 'Elements'
    | 'Music'
    | 'Captions'
    | 'Screen Recorder'
    | 'Templates'
    | 'Layers'
    | 'Interactivity';
  activeCaptionPresetId: string | null;
  captionsEnabled: boolean;
  canvasZoomDisplay: number;
  timelineCollapsed: boolean;
  isPlayingPreview: boolean;
  fastBetaEnabled: boolean;

  // Toast feedback
  toasts: ToastMessage[];

  // Actions
  dismissAnnouncement: () => void;
  toggleSecondaryNav: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setSettingsModal: (open: boolean, section?: string) => void;
  setOrbyDrawerOpen: (open: boolean) => void;
  setCreateVideoModalOpen: (open: boolean) => void;
  updateUserDisplayName: (name: string) => void;
  pushToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;

  // Project CRUD
  createProject: (opts?: {
    title?: string;
    aspectRatio?: '16:9' | '9:16';
    avatarId?: string;
    voiceId?: string;
    folder?: string;
  }) => ProjectItem;
  createProjectFromTemplate: (tpl: TemplateItem) => ProjectItem;
  renameProject: (id: string, newTitle: string) => void;
  duplicateProject: (id: string) => void;
  deleteProject: (id: string) => void;
  createFolder: (folderName: string) => void;
  openProjectInStudio: (projectId: string) => void;
  openBlankStudio: (opts?: { aspectRatio?: '16:9' | '9:16'; avatarId?: string; lookName?: string; voiceId?: string }) => void;

  // Avatars, Voices, Uploads, Brand, Integrations
  toggleFavoriteAvatar: (avatarId: string) => void;
  addCustomVoice: (name: string, language: string, gender: 'Female' | 'Male') => void;
  addUploadedAsset: (asset: Omit<UploadedAsset, 'id' | 'uploadedAt'>) => void;
  removeUploadedAsset: (id: string) => void;
  addBrandKit: (name: string, primaryColor: string) => void;
  toggleIntegrationConnection: (integrationId: string) => void;

  // AI Studio Editor Actions
  setStudioTitle: (title: string) => void;
  setStudioAspectRatio: (ratio: '16:9' | '9:16') => void;
  setActiveScene: (sceneId: string) => void;
  addStudioScene: () => void;
  duplicateStudioScene: (sceneId: string) => void;
  deleteStudioScene: (sceneId: string) => void;
  updateActiveScene: (patch: Partial<StudioScene>) => void;
  setActiveRightTool: (tool: HeyGenState['activeRightTool']) => void;
  setCaptionPreset: (presetId: string | null) => void;
  setCanvasZoomDisplay: (zoom: number) => void;
  setTimelineCollapsed: (collapsed: boolean) => void;
  setIsPlayingPreview: (playing: boolean) => void;
  setFastBetaEnabled: (enabled: boolean) => void;
  commitMockGeneration: () => ProjectItem;
}

const defaultFirstScene = createDefaultStudioScene(1, 'av-annie', 'vc-annie', '');

export const useHeyGenStore = create<HeyGenState>()(
  persist(
    (set, get) => ({
      userDisplayName: 'Alex',
      userInitial: 'A',
      planLabel: 'Free plan',
      announcementDismissed: false,
      secondaryNavCollapsed: false,
      mobileNavOpen: false,
      settingsModalOpen: false,
      settingsActiveSection: 'Account',
      orbyDrawerOpen: false,
      createVideoModalOpen: false,

      projects: INITIAL_PROJECTS,
      folders: ['My Projects', 'Q4 Campaigns'],
      favoriteAvatarIds: ['av-annie', 'av-marieke'],
      customVoices: [],
      uploads: INITIAL_UPLOADS,
      brandKits: INITIAL_BRAND_KITS,
      connectedIntegrationIds: ['int-chatgpt', 'int-canva'],

      studioProjectId: null,
      studioTitle: 'Untitled Video',
      studioAspectRatio: '16:9',
      studioScenes: [defaultFirstScene],
      activeSceneId: defaultFirstScene.id,
      activeRightTool: 'Avatar',
      activeCaptionPresetId: 'cap-brand',
      captionsEnabled: false,
      canvasZoomDisplay: 30,
      timelineCollapsed: false,
      isPlayingPreview: false,
      fastBetaEnabled: false,

      toasts: [],

      dismissAnnouncement: () => set({ announcementDismissed: true }),
      toggleSecondaryNav: () => set((s) => ({ secondaryNavCollapsed: !s.secondaryNavCollapsed })),
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
      setSettingsModal: (open, section) =>
        set((s) => ({
          settingsModalOpen: open,
          settingsActiveSection: section ?? s.settingsActiveSection,
        })),
      setOrbyDrawerOpen: (open) => set({ orbyDrawerOpen: open }),
      setCreateVideoModalOpen: (open) => set({ createVideoModalOpen: open }),
      updateUserDisplayName: (name) => {
        const trimmed = name.trim() || 'Creator';
        set({ userDisplayName: trimmed, userInitial: trimmed[0].toUpperCase() });
      },

      pushToast: (title, description) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((s) => ({ toasts: [...s.toasts.slice(-3), { id, title, description }] }));
        window.setTimeout(() => {
          set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
        }, 3600);
      },
      dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      createProject: (opts) => {
        const avatarId = opts?.avatarId ?? 'av-annie';
        const av = AVATARS_DATA.find((a) => a.id === avatarId) ?? AVATARS_DATA[0];
        const voiceId = opts?.voiceId ?? av.defaultVoiceId;
        const scene = createDefaultStudioScene(1, av.id, voiceId, '');
        const now = new Date().toISOString();
        const proj: ProjectItem = {
          id: `proj-${Date.now()}`,
          title: opts?.title?.trim() || 'Untitled Video',
          type: 'Avatar Video',
          status: 'Draft',
          aspectRatio: opts?.aspectRatio ?? '16:9',
          durationSec: 15,
          updatedAt: now,
          createdAt: now,
          folder: opts?.folder ?? 'My Projects',
          thumbnail: av.looks[0]?.thumbnail ?? STUDIO_DARK_STAGE_ANNIE,
          scenes: [scene],
        };
        set((s) => ({
          projects: [proj, ...s.projects],
          studioProjectId: proj.id,
          studioTitle: proj.title,
          studioAspectRatio: proj.aspectRatio,
          studioScenes: proj.scenes,
          activeSceneId: scene.id,
        }));
        return proj;
      },

      createProjectFromTemplate: (tpl) => {
        const now = new Date().toISOString();
        const scenes: StudioScene[] = tpl.scenes.map((sc, i) => ({
          ...createDefaultStudioScene(i + 1, tpl.avatarId, tpl.voiceId, sc.script),
          title: sc.title,
        }));
        const totalDuration = tpl.scenes.reduce((acc, sc) => acc + sc.durationSec, 0) || 45;
        const proj: ProjectItem = {
          id: `proj-${Date.now()}`,
          title: `${tpl.title} (Copy)`,
          type: 'Avatar Video',
          status: 'Draft',
          aspectRatio: tpl.aspectRatio,
          durationSec: totalDuration,
          updatedAt: now,
          createdAt: now,
          folder: 'My Projects',
          thumbnail: tpl.thumbnail,
          scenes,
        };
        set((s) => ({
          projects: [proj, ...s.projects],
          studioProjectId: proj.id,
          studioTitle: proj.title,
          studioAspectRatio: proj.aspectRatio,
          studioScenes: scenes,
          activeSceneId: scenes[0].id,
        }));
        return proj;
      },

      renameProject: (id, newTitle) => {
        const clean = newTitle.trim();
        if (!clean) return;
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, title: clean, updatedAt: new Date().toISOString() } : p
          ),
          studioTitle: s.studioProjectId === id ? clean : s.studioTitle,
        }));
      },

      duplicateProject: (id) => {
        const orig = get().projects.find((p) => p.id === id);
        if (!orig) return;
        const now = new Date().toISOString();
        const copy: ProjectItem = {
          ...orig,
          id: `proj-${Date.now()}`,
          title: `${orig.title} (Copy)`,
          updatedAt: now,
          createdAt: now,
          scenes: orig.scenes.map((sc, idx) => ({ ...sc, id: `scene-${Date.now()}-${idx}` })),
        };
        set((s) => ({ projects: [copy, ...s.projects] }));
      },

      deleteProject: (id) => {
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
        }));
      },

      createFolder: (folderName) => {
        const clean = folderName.trim();
        if (!clean) return;
        set((s) => ({
          folders: s.folders.includes(clean) ? s.folders : [...s.folders, clean],
        }));
      },

      openProjectInStudio: (projectId) => {
        const proj = get().projects.find((p) => p.id === projectId);
        if (!proj) return;
        const scenes = proj.scenes.length > 0 ? proj.scenes : [createDefaultStudioScene(1)];
        set({
          studioProjectId: proj.id,
          studioTitle: proj.title,
          studioAspectRatio: proj.aspectRatio,
          studioScenes: scenes,
          activeSceneId: scenes[0].id,
          isPlayingPreview: false,
        });
      },

      openBlankStudio: (opts) => {
        const avatarId = opts?.avatarId ?? 'av-annie';
        const av = AVATARS_DATA.find((a) => a.id === avatarId) ?? AVATARS_DATA[0];
        const voiceId = opts?.voiceId ?? av.defaultVoiceId;
        const sc = createDefaultStudioScene(1, av.id, voiceId, '');
        if (opts?.lookName) {
          sc.lookName = opts.lookName;
        }
        set({
          studioProjectId: null,
          studioTitle: 'Untitled Video',
          studioAspectRatio: opts?.aspectRatio ?? '16:9',
          studioScenes: [sc],
          activeSceneId: sc.id,
          activeRightTool: 'Avatar',
          isPlayingPreview: false,
        });
      },

      toggleFavoriteAvatar: (avatarId) =>
        set((s) => ({
          favoriteAvatarIds: s.favoriteAvatarIds.includes(avatarId)
            ? s.favoriteAvatarIds.filter((x) => x !== avatarId)
            : [...s.favoriteAvatarIds, avatarId],
        })),

      addCustomVoice: (name, language, gender) => {
        const v: VoiceItem = {
          id: `vc-custom-${Date.now()}`,
          name: name.trim() || 'Custom Studio Voice',
          language,
          gender,
          age: 'Young adult',
          useCase: 'Conversational',
          tags: ['Custom Clone', 'Natural', 'Mock Preview'],
          pitchHz: gender === 'Female' ? 230 : 140,
          isCustom: true,
        };
        set((s) => ({ customVoices: [v, ...s.customVoices] }));
      },

      addUploadedAsset: (asset) => {
        const item: UploadedAsset = {
          ...asset,
          id: `up-${Date.now()}`,
          uploadedAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ uploads: [item, ...s.uploads] }));
      },

      removeUploadedAsset: (id) =>
        set((s) => ({ uploads: s.uploads.filter((u) => u.id !== id) })),

      addBrandKit: (name, primaryColor) => {
        const kit: BrandKit = {
          id: `bk-${Date.now()}`,
          name: name.trim() || 'New Brand System',
          headingFont: 'Plus Jakarta Sans Bold',
          bodyFont: 'Inter Regular',
          colors: ['#232833', '#f7f8fa', primaryColor || '#00c4ff'],
          glossaryCount: 0,
        };
        set((s) => ({ brandKits: [...s.brandKits, kit] }));
      },

      toggleIntegrationConnection: (integrationId) =>
        set((s) => ({
          connectedIntegrationIds: s.connectedIntegrationIds.includes(integrationId)
            ? s.connectedIntegrationIds.filter((x) => x !== integrationId)
            : [...s.connectedIntegrationIds, integrationId],
        })),

      setStudioTitle: (title) => {
        set((s) => ({
          studioTitle: title,
          projects: s.studioProjectId
            ? s.projects.map((p) =>
                p.id === s.studioProjectId ? { ...p, title: title || 'Untitled Video', updatedAt: new Date().toISOString() } : p
              )
            : s.projects,
        }));
      },

      setStudioAspectRatio: (ratio) => set({ studioAspectRatio: ratio }),
      setActiveScene: (sceneId) => set({ activeSceneId: sceneId }),

      addStudioScene: () => {
        const s = get();
        const curr = s.studioScenes.find((sc) => sc.id === s.activeSceneId) ?? s.studioScenes[0];
        const nextIdx = s.studioScenes.length + 1;
        const nextScene = createDefaultStudioScene(
          nextIdx,
          curr?.avatarId ?? 'av-annie',
          curr?.voiceId ?? 'vc-annie',
          ''
        );
        set({
          studioScenes: [...s.studioScenes, nextScene],
          activeSceneId: nextScene.id,
        });
      },

      duplicateStudioScene: (sceneId) => {
        const s = get();
        const idx = s.studioScenes.findIndex((sc) => sc.id === sceneId);
        if (idx === -1) return;
        const orig = s.studioScenes[idx];
        const copy: StudioScene = {
          ...orig,
          id: `scene-${Date.now()}`,
          title: `${orig.title} (Copy)`,
        };
        const updated = [...s.studioScenes];
        updated.splice(idx + 1, 0, copy);
        set({ studioScenes: updated, activeSceneId: copy.id });
      },

      deleteStudioScene: (sceneId) => {
        const s = get();
        if (s.studioScenes.length <= 1) return;
        const remaining = s.studioScenes.filter((sc) => sc.id !== sceneId);
        set({
          studioScenes: remaining,
          activeSceneId: s.activeSceneId === sceneId ? remaining[0].id : s.activeSceneId,
        });
      },

      updateActiveScene: (patch) => {
        set((s) => {
          const updatedScenes = s.studioScenes.map((sc) =>
            sc.id === s.activeSceneId ? { ...sc, ...patch } : sc
          );
          return {
            studioScenes: updatedScenes,
            projects: s.studioProjectId
              ? s.projects.map((p) =>
                  p.id === s.studioProjectId
                    ? { ...p, scenes: updatedScenes, updatedAt: new Date().toISOString() }
                    : p
                )
              : s.projects,
          };
        });
      },

      setActiveRightTool: (tool) => set({ activeRightTool: tool }),
      setCaptionPreset: (presetId) =>
        set({ activeCaptionPresetId: presetId, captionsEnabled: presetId !== null }),
      setCanvasZoomDisplay: (zoom) => set({ canvasZoomDisplay: Math.min(200, Math.max(15, zoom)) }),
      setTimelineCollapsed: (collapsed) => set({ timelineCollapsed: collapsed }),
      setIsPlayingPreview: (playing) => set({ isPlayingPreview: playing }),
      setFastBetaEnabled: (enabled) => set({ fastBetaEnabled: enabled }),

      commitMockGeneration: () => {
        const s = get();
        const now = new Date().toISOString();
        const firstAv = AVATARS_DATA.find((a) => a.id === s.studioScenes[0]?.avatarId) ?? AVATARS_DATA[0];
        const estDuration = Math.max(
          12,
          s.studioScenes.reduce((acc, sc) => acc + Math.max(6, Math.ceil(sc.script.trim().split(/\s+/).filter(Boolean).length * 0.45)), 0)
        );
        if (s.studioProjectId) {
          let updatedProj: ProjectItem | undefined;
          const nextProjects = s.projects.map((p) => {
            if (p.id === s.studioProjectId) {
              updatedProj = {
                ...p,
                title: s.studioTitle.trim() || 'Untitled Video',
                status: 'Completed',
                aspectRatio: s.studioAspectRatio,
                durationSec: estDuration,
                updatedAt: now,
                scenes: s.studioScenes,
              };
              return updatedProj;
            }
            return p;
          });
          if (updatedProj) {
            set({ projects: nextProjects });
            return updatedProj;
          }
        }
        const created: ProjectItem = {
          id: `proj-${Date.now()}`,
          title: s.studioTitle.trim() || 'Untitled Video',
          type: 'Avatar Video',
          status: 'Completed',
          aspectRatio: s.studioAspectRatio,
          durationSec: estDuration,
          updatedAt: now,
          createdAt: now,
          folder: 'My Projects',
          thumbnail: firstAv.looks[0]?.thumbnail ?? STUDIO_DARK_STAGE_ANNIE,
          scenes: s.studioScenes,
        };
        set({
          projects: [created, ...s.projects],
          studioProjectId: created.id,
        });
        return created;
      },
    }),
    {
      name: 'heygen-ui-reconstruction-v1',
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        userDisplayName: state.userDisplayName,
        userInitial: state.userInitial,
        announcementDismissed: state.announcementDismissed,
        secondaryNavCollapsed: state.secondaryNavCollapsed,
        projects: state.projects,
        folders: state.folders,
        favoriteAvatarIds: state.favoriteAvatarIds,
        customVoices: state.customVoices,
        uploads: state.uploads,
        brandKits: state.brandKits,
        connectedIntegrationIds: state.connectedIntegrationIds,
        studioProjectId: state.studioProjectId,
        studioTitle: state.studioTitle,
        studioAspectRatio: state.studioAspectRatio,
        studioScenes: state.studioScenes,
        activeSceneId: state.activeSceneId,
        activeCaptionPresetId: state.activeCaptionPresetId,
        captionsEnabled: state.captionsEnabled,
      }),
    }
  )
);

export const ALL_VOICES_SELECTOR = (s: HeyGenState) => [...s.customVoices, ...VOICES_DATA];
export const ALL_INTEGRATIONS = INTEGRATIONS_DATA;
