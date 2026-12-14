import { makeAvatarPortrait, makeTemplateSlide, STUDIO_DARK_STAGE_ANNIE } from './visualAssets';

export interface AvatarLook {
  id: string;
  name: string;
  thumbnail: string;
  environment: string;
}

export interface AvatarItem {
  id: string;
  name: string;
  category: 'Professional' | 'Lifestyle' | 'UGC' | 'Community';
  gender: 'Female' | 'Male';
  defaultVoiceId: string;
  primaryImage: string;
  secondaryTopImage: string;
  secondaryBottomImage: string;
  looksCount: number;
  tags: string[];
  looks: AvatarLook[];
}

export interface VoiceItem {
  id: string;
  name: string;
  language: string;
  gender: 'Female' | 'Male';
  age: 'Young adult' | 'Middle-aged' | 'Old';
  useCase: 'Conversational' | 'Ads and Social' | 'Informative and educational' | 'Narrative & Story';
  tags: string[];
  pitchHz: number;
  isCustom?: boolean;
}

export interface TemplateSlideInfo {
  id: string;
  title: string;
  script: string;
  thumbnail: string;
  durationSec: number;
}

export interface TemplateItem {
  id: string;
  title: string;
  category:
    | 'Recommended'
    | 'Training'
    | 'Corporate'
    | 'Marketing'
    | 'Sales'
    | 'Tutorials & Explainers'
    | 'Real Estate'
    | 'Finance';
  aspectRatio: '16:9' | '9:16';
  durationLabel: string;
  author: string;
  role: string;
  avatarId: string;
  voiceId: string;
  thumbnail: string;
  scenes: TemplateSlideInfo[];
}

export interface IntegrationItem {
  id: string;
  name: string;
  description: string;
  category: 'AI & Agents' | 'Automation' | 'Design & Video' | 'CRM & Messaging';
  iconBg: string;
  iconText: string;
  iconColor: string;
  isNew?: boolean;
  connected?: boolean;
}

export interface CaptionStylePreset {
  id: string;
  name: string;
  badge: string;
  darkCard: boolean;
  sampleClass: string;
}

export interface StudioScene {
  id: string;
  title: string;
  script: string;
  avatarId: string;
  lookName: string;
  voiceId: string;
  avatarMode: 'Pro' | 'Standard' | 'Lip sync';
  bgType: 'studio' | 'remove' | 'color';
  bgColor: string;
  layout: 'Original' | 'Circle';
  cornerRadius: number;
  zoomPct: number;
  textOverlay: string;
  showLogoOverlay: boolean;
  mediaOverlayUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: 'Avatar Video' | 'Agent' | 'Translations' | 'Apps';
  status: 'Draft' | 'Completed';
  aspectRatio: '16:9' | '9:16';
  durationSec: number;
  updatedAt: string;
  createdAt: string;
  folder: string;
  thumbnail: string;
  scenes: StudioScene[];
}

export interface UploadedAsset {
  id: string;
  name: string;
  kind: 'image' | 'video' | 'audio';
  sizeLabel: string;
  uploadedAt: string;
  previewUrl: string;
}

export interface BrandKit {
  id: string;
  name: string;
  headingFont: string;
  bodyFont: string;
  colors: string[];
  glossaryCount: number;
}

export const AVATARS_DATA: AvatarItem[] = [
  {
    id: 'av-annie',
    name: 'Annie',
    category: 'Professional',
    gender: 'Female',
    defaultVoiceId: 'vc-annie',
    primaryImage: makeAvatarPortrait({ bg1: '#f4f4f6', bg2: '#e4e4e9', hair: '#4a3222', skin: '#ecc3a5', outfit: '#cdb69e', accent: '#ffffff' }),
    secondaryTopImage: STUDIO_DARK_STAGE_ANNIE,
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#eef6fc', bg2: '#dbeafe', hair: '#4a3222', skin: '#ecc3a5', outfit: '#e2e8f0', accent: '#ffffff' }),
    looksCount: 24,
    tags: ['Avatar 6', 'Spokesperson', 'Studio & Office'],
    looks: [
      { id: 'lk-annie-1', name: 'Annie Casual Standing Front 2', thumbnail: STUDIO_DARK_STAGE_ANNIE, environment: 'Dark Keynote Stage' },
      { id: 'lk-annie-2', name: 'Annie Executive Blazer', thumbnail: makeAvatarPortrait({ bg1: '#f4f4f6', bg2: '#e4e4e9', hair: '#4a3222', skin: '#ecc3a5', outfit: '#cdb69e' }), environment: 'Bright Studio' },
      { id: 'lk-annie-3', name: 'Annie Crisp Daylight', thumbnail: makeAvatarPortrait({ bg1: '#eef6fc', bg2: '#dbeafe', hair: '#4a3222', skin: '#ecc3a5', outfit: '#cbd5e1' }), environment: 'Minimal Loft' },
      { id: 'lk-annie-4', name: 'Annie Boardroom Keynote', thumbnail: makeAvatarPortrait({ bg1: '#1e293b', bg2: '#0f172a', hair: '#4a3222', skin: '#ecc3a5', outfit: '#0284c7', studioDark: true }), environment: 'Evening Office' },
    ],
  },
  {
    id: 'av-marieke',
    name: 'Marieke',
    category: 'Lifestyle',
    gender: 'Female',
    defaultVoiceId: 'vc-leanne',
    primaryImage: makeAvatarPortrait({ bg1: '#1e293b', bg2: '#334155', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#94a3b8', accent: '#f8fafc', studioDark: true }),
    secondaryTopImage: makeAvatarPortrait({ bg1: '#fef3c7', bg2: '#fde68a', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#b45309', accent: '#fef3c7' }),
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#ecfdf5', bg2: '#d1fae5', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#115e59', accent: '#ffffff' }),
    looksCount: 29,
    tags: ['Avatar 6', 'Lifestyle', 'Multilingual'],
    looks: [
      { id: 'lk-mar-1', name: 'Marieke Modern Corporate 2', thumbnail: makeAvatarPortrait({ bg1: '#1e293b', bg2: '#334155', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#94a3b8', studioDark: true }), environment: 'Skyline Boardroom' },
      { id: 'lk-mar-2', name: 'Marieke Kitchen 1', thumbnail: makeAvatarPortrait({ bg1: '#fef3c7', bg2: '#fde68a', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#b45309' }), environment: 'Warm Kitchen' },
      { id: 'lk-mar-3', name: 'Marieke Warm Autumn 1', thumbnail: makeAvatarPortrait({ bg1: '#451a03', bg2: '#78350f', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#3f6212', studioDark: true }), environment: 'Library Study' },
      { id: 'lk-mar-4', name: 'Marieke Office 1', thumbnail: makeAvatarPortrait({ bg1: '#f1f5f9', bg2: '#cbd5e1', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#86198f' }), environment: 'Creative Pods' },
      { id: 'lk-mar-5', name: 'Marieke Livingroom 6', thumbnail: makeAvatarPortrait({ bg1: '#ecfdf5', bg2: '#d1fae5', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#115e59' }), environment: 'Home Livingroom' },
      { id: 'lk-mar-6', name: 'Marieke Kitchen 2', thumbnail: makeAvatarPortrait({ bg1: '#fffbeb', bg2: '#fed7aa', hair: '#5c3a24', skin: '#f1c9ad', outfit: '#d97706' }), environment: 'Island Counter' },
    ],
  },
  {
    id: 'av-sawyer',
    name: 'Sawyer',
    category: 'UGC',
    gender: 'Male',
    defaultVoiceId: 'vc-lewis',
    primaryImage: makeAvatarPortrait({ bg1: '#292524', bg2: '#1c1917', hair: '#271c15', skin: '#e6b89c', outfit: '#451a03', accent: '#111827', studioDark: true }),
    secondaryTopImage: makeAvatarPortrait({ bg1: '#e7e5e4', bg2: '#d6d3d1', hair: '#271c15', skin: '#e6b89c', outfit: '#1e293b', accent: '#1e293b' }),
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#dbeafe', bg2: '#bfdbfe', hair: '#271c15', skin: '#e6b89c', outfit: '#334155', accent: '#f8fafc' }),
    looksCount: 18,
    tags: ['Podcast', 'Creator', 'UGC'],
    looks: [
      { id: 'lk-saw-1', name: 'Sawyer Podcast Studio', thumbnail: makeAvatarPortrait({ bg1: '#292524', bg2: '#1c1917', hair: '#271c15', skin: '#e6b89c', outfit: '#451a03', studioDark: true }), environment: 'Bookshelf Mic Set' },
      { id: 'lk-saw-2', name: 'Sawyer Casual Tee', thumbnail: makeAvatarPortrait({ bg1: '#e7e5e4', bg2: '#d6d3d1', hair: '#271c15', skin: '#e6b89c', outfit: '#1e293b' }), environment: 'Neutral Wall' },
    ],
  },
  {
    id: 'av-cora',
    name: 'Cora',
    category: 'Professional',
    gender: 'Female',
    defaultVoiceId: 'vc-deirdre',
    primaryImage: makeAvatarPortrait({ bg1: '#e2e8f0', bg2: '#cbd5e1', hair: '#9a3412', skin: '#f5d0b5', outfit: '#a8896c', accent: '#ffffff' }),
    secondaryTopImage: makeAvatarPortrait({ bg1: '#f8fafc', bg2: '#e2e8f0', hair: '#9a3412', skin: '#f5d0b5', outfit: '#312e81', accent: '#ffffff' }),
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#dcfce7', bg2: '#bbf7d0', hair: '#9a3412', skin: '#f5d0b5', outfit: '#064e3b', accent: '#ecfdf5' }),
    looksCount: 22,
    tags: ['Enterprise', 'L&D', 'Training'],
    looks: [
      { id: 'lk-cor-1', name: 'Cora Glass Office', thumbnail: makeAvatarPortrait({ bg1: '#e2e8f0', bg2: '#cbd5e1', hair: '#9a3412', skin: '#f5d0b5', outfit: '#a8896c' }), environment: 'Highrise Office' },
      { id: 'lk-cor-2', name: 'Cora Emerald Dress', thumbnail: makeAvatarPortrait({ bg1: '#dcfce7', bg2: '#bbf7d0', hair: '#9a3412', skin: '#f5d0b5', outfit: '#064e3b' }), environment: 'Garden Atrium' },
    ],
  },
  {
    id: 'av-brianna',
    name: 'Brianna',
    category: 'Lifestyle',
    gender: 'Female',
    defaultVoiceId: 'vc-annie',
    primaryImage: makeAvatarPortrait({ bg1: '#fef9c3', bg2: '#f3f4f6', hair: '#d4a359', skin: '#f3ceb2', outfit: '#e5e7eb', accent: '#ffffff' }),
    secondaryTopImage: makeAvatarPortrait({ bg1: '#f1f5f9', bg2: '#e2e8f0', hair: '#d4a359', skin: '#f3ceb2', outfit: '#d6d3d1', accent: '#ffffff' }),
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#ede9fe', bg2: '#ddd6fe', hair: '#d4a359', skin: '#f3ceb2', outfit: '#4c1d95', accent: '#ffffff' }),
    looksCount: 16,
    tags: ['Warm', 'Desk Setup', 'Explainer'],
    looks: [
      { id: 'lk-bri-1', name: 'Brianna Home Desk', thumbnail: makeAvatarPortrait({ bg1: '#fef9c3', bg2: '#f3f4f6', hair: '#d4a359', skin: '#f3ceb2', outfit: '#e5e7eb' }), environment: 'Sunlit Study' },
    ],
  },
  {
    id: 'av-kurt',
    name: 'Kurt',
    category: 'Community',
    gender: 'Male',
    defaultVoiceId: 'vc-brodie',
    primaryImage: makeAvatarPortrait({ bg1: '#18181b', bg2: '#27272a', hair: '#3f3f46', skin: '#dfa989', outfit: '#0f172a', accent: '#38bdf8', studioDark: true }),
    secondaryTopImage: makeAvatarPortrait({ bg1: '#f1f5f9', bg2: '#cbd5e1', hair: '#3f3f46', skin: '#dfa989', outfit: '#1e3a8a', accent: '#ffffff' }),
    secondaryBottomImage: makeAvatarPortrait({ bg1: '#fef2f2', bg2: '#fee2e2', hair: '#3f3f46', skin: '#dfa989', outfit: '#374151', accent: '#ffffff' }),
    looksCount: 14,
    tags: ['Keynote', 'Finance', 'Tech'],
    looks: [
      { id: 'lk-kur-1', name: 'Kurt Neon Stage', thumbnail: makeAvatarPortrait({ bg1: '#18181b', bg2: '#27272a', hair: '#3f3f46', skin: '#dfa989', outfit: '#0f172a', studioDark: true }), environment: 'Keynote Lounge' },
    ],
  },
];

export const VOICES_DATA: VoiceItem[] = [
  {
    id: 'vc-annie',
    name: 'Annie - Lifelike',
    language: 'English (United States)',
    gender: 'Female',
    age: 'Young adult',
    useCase: 'Ads and Social',
    tags: ['Young', 'Mellow', 'Clear', 'Soft', 'Natural', 'Ads', 'E-learning', 'HeyGen Voice'],
    pitchHz: 235,
  },
  {
    id: 'vc-leanne',
    name: 'Leanne - Expressive',
    language: 'English (Australia)',
    gender: 'Female',
    age: 'Young adult',
    useCase: 'Conversational',
    tags: ['Bright', 'Warm', 'Conversational', 'HeyGen Voice'],
    pitchHz: 250,
  },
  {
    id: 'vc-lewis',
    name: 'Lewis - Imaginative',
    language: 'English (United Kingdom)',
    gender: 'Male',
    age: 'Middle-aged',
    useCase: 'Narrative & Story',
    tags: ['Deep', 'Articulate', 'Documentary', 'HeyGen Voice'],
    pitchHz: 145,
  },
  {
    id: 'vc-deirdre',
    name: 'Deirdre - Gentle',
    language: 'English (Ireland)',
    gender: 'Female',
    age: 'Middle-aged',
    useCase: 'Informative and educational',
    tags: ['Calm', 'Instructional', 'Corporate', 'HeyGen Voice'],
    pitchHz: 220,
  },
  {
    id: 'vc-brodie',
    name: 'Brodie - Broadcast',
    language: 'English (United States)',
    gender: 'Male',
    age: 'Middle-aged',
    useCase: 'Informative and educational',
    tags: ['Confident', 'Keynote', 'Product Demo', 'HeyGen Voice'],
    pitchHz: 132,
  },
  {
    id: 'vc-minh',
    name: 'Minh - Clear Studio',
    language: 'Vietnamese',
    gender: 'Male',
    age: 'Young adult',
    useCase: 'Informative and educational',
    tags: ['Natural', 'Clear', 'Tutorials', 'HeyGen Voice'],
    pitchHz: 155,
  },
];

const SLIDE_FOCUS_1 = makeTemplateSlide({
  bg1: '#f5f7ff',
  bg2: '#ede9fe',
  badge: '01',
  headline1: 'Deep Work: A',
  headline2: 'Productivity System',
  sub: 'Reclaim your focus and do your best work every day',
  titleColor: '#4c1d95',
  pillColor: '#a78bfa',
  avatarSkin: '#dfa989',
  avatarOutfit: '#93c5fd',
  avatarHair: '#292524',
});

const SLIDE_FOCUS_2 = makeTemplateSlide({
  bg1: '#f8fafc',
  bg2: '#e0e7ff',
  badge: '02',
  headline1: 'Eliminate Context',
  headline2: 'Switching Cost',
  sub: 'Structure 90-minute focus blocks across your team',
  titleColor: '#3730a3',
  pillColor: '#818cf8',
  avatarSkin: '#dfa989',
  avatarOutfit: '#93c5fd',
  avatarHair: '#292524',
});

const SLIDE_SALES_1 = makeTemplateSlide({
  bg1: '#3b1ddb',
  bg2: '#4338ca',
  badge: 'Q4',
  headline1: 'SALES REPORT',
  headline2: '2040 OUTLOOK',
  sub: 'Annual ARR growth, enterprise retention & regional pipeline',
  titleColor: '#ffffff',
  pillColor: '#818cf8',
  avatarSkin: '#f1c9ad',
  avatarOutfit: '#f1f5f9',
  avatarHair: '#5c3a24',
});

const SLIDE_MARKETING_1 = makeTemplateSlide({
  bg1: '#ecfeff',
  bg2: '#cffafe',
  badge: 'NEW',
  headline1: 'AI Product Launch',
  headline2: 'Feature Reel',
  sub: 'Turn release notes into high-converting product walkthroughs',
  titleColor: '#0e7490',
  pillColor: '#06b6d4',
  avatarSkin: '#ecc3a5',
  avatarOutfit: '#1e293b',
  avatarHair: '#4a3222',
});

const SLIDE_CORP_1 = makeTemplateSlide({
  bg1: '#0f172a',
  bg2: '#1e293b',
  badge: 'HR',
  headline1: 'New Hire Global',
  headline2: 'Onboarding Guide',
  sub: 'Welcome teammates consistently in 40+ languages',
  titleColor: '#f8fafc',
  pillColor: '#38bdf8',
  avatarSkin: '#f5d0b5',
  avatarOutfit: '#cbd5e1',
  avatarHair: '#9a3412',
});

const SLIDE_FINANCE_1 = makeTemplateSlide({
  bg1: '#f0fdf4',
  bg2: '#dcfce7',
  badge: 'CFO',
  headline1: 'Quarterly Portfolio',
  headline2: 'Briefing Update',
  sub: 'Clear executive commentary on margin & cashflow metrics',
  titleColor: '#14532d',
  pillColor: '#22c55e',
  avatarSkin: '#dfa989',
  avatarOutfit: '#1e293b',
  avatarHair: '#3f3f46',
});

export const TEMPLATES_DATA: TemplateItem[] = [
  {
    id: 'tpl-focus',
    title: 'Focus Framework Intro',
    category: 'Recommended',
    aspectRatio: '16:9',
    durationLabel: '01:31',
    author: 'Morgan Lee',
    role: 'Performance Coach & Author',
    avatarId: 'av-sawyer',
    voiceId: 'vc-brodie',
    thumbnail: SLIDE_FOCUS_1,
    scenes: [
      {
        id: 'ts-1',
        title: '01 · Course Introduction',
        script: 'Welcome to Deep Work: A Productivity System. Today we will reclaim your focus and design repeatable habits for high-impact output.',
        thumbnail: SLIDE_FOCUS_1,
        durationSec: 28,
      },
      {
        id: 'ts-2',
        title: '02 · Context Switching',
        script: 'Every unplanned notification costs up to twenty minutes of cognitive recovery. Let us group shallow tasks into a dedicated afternoon window.',
        thumbnail: SLIDE_FOCUS_2,
        durationSec: 32,
      },
      {
        id: 'ts-3',
        title: '03 · Daily Rituals',
        script: 'Start tomorrow with one ninety-minute distraction-free sprint before opening chat or email.',
        thumbnail: SLIDE_FOCUS_1,
        durationSec: 31,
      },
    ],
  },
  {
    id: 'tpl-sales',
    title: 'Minimalist Sales Report',
    category: 'Sales',
    aspectRatio: '16:9',
    durationLabel: '01:12',
    author: 'Marieke Van Dijk',
    role: 'VP of Revenue Operations',
    avatarId: 'av-marieke',
    voiceId: 'vc-leanne',
    thumbnail: SLIDE_SALES_1,
    scenes: [
      {
        id: 'ts-s1',
        title: '01 · Executive Highlights',
        script: 'Here is our quarterly sales report outlook. Net enterprise retention climbed to 118 percent across North America and EMEA.',
        thumbnail: SLIDE_SALES_1,
        durationSec: 36,
      },
      {
        id: 'ts-s2',
        title: '02 · Next Quarter Priorities',
        script: 'Next quarter we are expanding automated video outreach across mid-market accounts.',
        thumbnail: SLIDE_FOCUS_2,
        durationSec: 36,
      },
    ],
  },
  {
    id: 'tpl-launch',
    title: 'AI Product Launch Walkthrough',
    category: 'Marketing',
    aspectRatio: '16:9',
    durationLabel: '00:58',
    author: 'Annie Chen',
    role: 'Product Marketing Lead',
    avatarId: 'av-annie',
    voiceId: 'vc-annie',
    thumbnail: SLIDE_MARKETING_1,
    scenes: [
      {
        id: 'ts-m1',
        title: '01 · What is New',
        script: 'Meet our latest release! Ship studio-grade product explainers in minutes straight from your browser.',
        thumbnail: SLIDE_MARKETING_1,
        durationSec: 58,
      },
    ],
  },
  {
    id: 'tpl-onboarding',
    title: 'Global Employee Onboarding',
    category: 'Training',
    aspectRatio: '16:9',
    durationLabel: '01:45',
    author: 'Cora Jenkins',
    role: 'People & Culture Partner',
    avatarId: 'av-cora',
    voiceId: 'vc-deirdre',
    thumbnail: SLIDE_CORP_1,
    scenes: [
      {
        id: 'ts-c1',
        title: '01 · Welcome Aboard',
        script: 'Welcome to the team! In this short guide, we will walk through your first-week checklist, security setup, and team rituals.',
        thumbnail: SLIDE_CORP_1,
        durationSec: 48,
      },
    ],
  },
  {
    id: 'tpl-finance',
    title: 'Executive Finance Briefing',
    category: 'Finance',
    aspectRatio: '16:9',
    durationLabel: '01:20',
    author: 'Kurt Meyer',
    role: 'Financial Strategy Director',
    avatarId: 'av-kurt',
    voiceId: 'vc-lewis',
    thumbnail: SLIDE_FINANCE_1,
    scenes: [
      {
        id: 'ts-f1',
        title: '01 · Portfolio Summary',
        script: 'Operating margins expanded by 240 basis points this quarter while maintaining disciplined R&D investment.',
        thumbnail: SLIDE_FINANCE_1,
        durationSec: 40,
      },
    ],
  },
  {
    id: 'tpl-social-reel',
    title: 'Creator Vertical Tip Reel',
    category: 'Tutorials & Explainers',
    aspectRatio: '9:16',
    durationLabel: '00:42',
    author: 'Brianna Cole',
    role: 'Creator Educator',
    avatarId: 'av-brianna',
    voiceId: 'vc-annie',
    thumbnail: SLIDE_MARKETING_1,
    scenes: [
      {
        id: 'ts-v1',
        title: '01 · Hook & Tip',
        script: 'Three quick tips to double viewer retention on your next vertical tutorial video.',
        thumbnail: SLIDE_MARKETING_1,
        durationSec: 42,
      },
    ],
  },
];

export const INTEGRATIONS_DATA: IntegrationItem[] = [
  { id: 'int-chatgpt', name: 'ChatGPT App', description: 'Generate video directly in ChatGPT.', category: 'AI & Agents', iconBg: '#10a37f', iconText: 'GPT', iconColor: '#ffffff', isNew: true },
  { id: 'int-n8n', name: 'n8n', description: 'Build workflow automations with HeyGen in n8n. Connect to 400+ apps and automate...', category: 'Automation', iconBg: '#fff1f2', iconText: 'n8n', iconColor: '#ea4b71', isNew: true },
  { id: 'int-autohive', name: 'Autohive', description: 'Connect HeyGen with Autohive to add personalized AI video to your sales workflows and...', category: 'AI & Agents', iconBg: '#facc15', iconText: 'AH', iconColor: '#18181b', isNew: true },
  { id: 'int-slack', name: 'Slack', description: 'Create videos from Slack conversations without switching apps. Turn...', category: 'CRM & Messaging', iconBg: '#f8fafc', iconText: '#', iconColor: '#4a154b', isNew: true },
  { id: 'int-hubspot', name: 'HubSpot', description: 'Create and send personalized videos at scale. Sync with your CRM to automate dynamic...', category: 'CRM & Messaging', iconBg: '#fff7ed', iconText: 'HS', iconColor: '#ff7a59' },
  { id: 'int-vimeo', name: 'Vimeo', description: 'The Vimeo integration helps you centralize and manage your AI-generated videos from...', category: 'Design & Video', iconBg: '#0f172a', iconText: 'v', iconColor: '#38bdf8' },
  { id: 'int-adobe', name: 'Adobe Express Plugin', description: 'Bring HeyGen into Adobe for seamless editing. Create standout videos with just a fe...', category: 'Design & Video', iconBg: '#18181b', iconText: 'Ae', iconColor: '#ec4899' },
  { id: 'int-canva', name: 'Canva App', description: 'Integrate HeyGen with Canva to power up designs. Create polished videos right inside...', category: 'Design & Video', iconBg: '#06b6d4', iconText: 'Ca', iconColor: '#ffffff' },
  { id: 'int-tolstoy', name: 'Tolstoy AI Video Player', description: 'Embed HeyGen videos on sites, emails, or SMS. Boost views and drive traffic across channels.', category: 'Design & Video', iconBg: '#111827', iconText: '••', iconColor: '#ffffff' },
  { id: 'int-trupeer', name: 'Trupeer AI Screen Recorder', description: 'Upgrade screen recordings with AI voiceovers and effects. Supports 20+ languages in on...', category: 'Design & Video', iconBg: '#f8fafc', iconText: '+', iconColor: '#111827' },
  { id: 'int-flowshare', name: 'FlowShare', description: 'Turn tasks into step-by-step guides instantly. Great for onboarding, training, or...', category: 'Automation', iconBg: '#1e3a8a', iconText: 'FS', iconColor: '#ffffff' },
  { id: 'int-mindstamp', name: 'Mindstamp', description: 'Add interactivity to your videos with buttons, quizzes, and more. Boost engagement with...', category: 'Design & Video', iconBg: '#312e81', iconText: 'M', iconColor: '#ffffff' },
  { id: 'int-repurpose', name: 'Repurpose.io', description: 'Turn your HeyGen video into a post and auto-share it everywhere. Distribute conten...', category: 'Automation', iconBg: '#fb7185', iconText: 'R', iconColor: '#ffffff' },
  { id: 'int-zapier', name: 'Zapier', description: 'Connect HeyGen to thousands of apps and automate tasks. No code needed.', category: 'Automation', iconBg: '#ff4f00', iconText: 'zap', iconColor: '#ffffff' },
  { id: 'int-make', name: 'Make', description: 'Visually build automations for HeyGen videos. Streamline tasks and systems without any...', category: 'Automation', iconBg: '#faf5ff', iconText: '///', iconColor: '#9333ea' },
  { id: 'int-pabbly', name: 'Pabbly', description: 'Connect 2,000+ tools to automate video workflows. Boost productivity with...', category: 'Automation', iconBg: '#10b981', iconText: 'P', iconColor: '#ffffff' },
];

export const CAPTION_PRESETS: CaptionStylePreset[] = [
  { id: 'cap-brand', name: 'Brand', badge: 'Brand', darkCard: true, sampleClass: 'text-white font-semibold tracking-wide' },
  { id: 'cap-emoji', name: 'RING YOUR STORY TO LI', badge: 'Emoji Pop', darkCard: true, sampleClass: 'text-cyan-300 font-extrabold uppercase text-[11px]' },
  { id: 'cap-cond-bold', name: 'Bring your story to life', badge: 'Condensed Bol...', darkCard: true, sampleClass: 'text-white font-bold tracking-tight text-xs' },
  { id: 'cap-simple', name: 'Simple', badge: 'Simple', darkCard: true, sampleClass: 'text-white font-medium text-xs' },
  { id: 'cap-cond-line', name: 'Bring your story', badge: 'Condensed Lin...', darkCard: true, sampleClass: 'text-slate-200 underline decoration-cyan-400 text-xs' },
  { id: 'cap-highlight', name: 'Highlight', badge: 'Highlight', darkCard: true, sampleClass: 'bg-cyan-400 text-slate-950 px-1.5 py-0.5 rounded font-bold text-xs' },
  { id: 'cap-extrude', name: 'BRING YOUR STORY TO LIFE', badge: 'Extrude Italic', darkCard: true, sampleClass: 'text-lime-400 italic font-black text-[11px]' },
  { id: 'cap-chat', name: 'Chat Pill', badge: 'Chat Pill', darkCard: false, sampleClass: 'bg-slate-900 text-white px-2.5 py-1 rounded-full text-xs font-medium' },
  { id: 'cap-playful', name: 'Bring your story to life', badge: 'Playful', darkCard: false, sampleClass: 'text-sky-600 font-semibold text-xs' },
  { id: 'cap-shadow-lime', name: 'Shadow Lime', badge: 'Shadow Lime', darkCard: true, sampleClass: 'text-lime-300 font-bold drop-shadow text-xs' },
  { id: 'cap-subtle-gray', name: 'Subtle Gray', badge: 'Subtle Gray', darkCard: false, sampleClass: 'text-slate-600 font-medium text-xs' },
];

export const INITIAL_BRAND_KITS: BrandKit[] = [
  {
    id: 'bk-demo',
    name: 'Demo HeyGen Brand Kit',
    headingFont: 'Plus Jakarta Sans Bold',
    bodyFont: 'Inter Regular',
    colors: ['#000000', '#f7f8fa', '#00c4ff'],
    glossaryCount: 6,
  },
];

export function createDefaultStudioScene(index = 1, avatarId = 'av-annie', voiceId = 'vc-annie', script = ''): StudioScene {
  const av = AVATARS_DATA.find((a) => a.id === avatarId) ?? AVATARS_DATA[0];
  return {
    id: `scene-${Date.now()}-${index}`,
    title: `Scene ${index}`,
    script,
    avatarId: av.id,
    lookName: av.looks[0]?.name ?? `${av.name} Studio`,
    voiceId,
    avatarMode: 'Pro',
    bgType: 'studio',
    bgColor: '#1e293b',
    layout: 'Original',
    cornerRadius: 0,
    zoomPct: 100,
    textOverlay: '',
    showLogoOverlay: false,
  };
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-q4-walkthrough',
    title: 'Avatar 6 Product Walkthrough',
    type: 'Avatar Video',
    status: 'Completed',
    aspectRatio: '16:9',
    durationSec: 58,
    updatedAt: '2026-12-13T18:20:00Z',
    createdAt: '2026-12-12T10:15:00Z',
    folder: 'My Projects',
    thumbnail: SLIDE_MARKETING_1,
    scenes: [
      createDefaultStudioScene(
        1,
        'av-annie',
        'vc-annie',
        'Welcome to our Avatar 6 product walkthrough. Notice how every layout token and studio control stays responsive across devices.'
      ),
    ],
  },
  {
    id: 'proj-focus-course',
    title: 'Focus Framework Intro (Draft)',
    type: 'Avatar Video',
    status: 'Draft',
    aspectRatio: '16:9',
    durationSec: 91,
    updatedAt: '2026-12-14T01:40:00Z',
    createdAt: '2026-12-13T09:00:00Z',
    folder: 'My Projects',
    thumbnail: SLIDE_FOCUS_1,
    scenes: [
      createDefaultStudioScene(
        1,
        'av-sawyer',
        'vc-brodie',
        'Welcome to Deep Work: A Productivity System. Let us structure distraction-free sprints across your week.'
      ),
      createDefaultStudioScene(
        2,
        'av-sawyer',
        'vc-brodie',
        'Group meetings into predictable blocks so makers get uninterrupted morning focus.'
      ),
    ],
  },
  {
    id: 'proj-sales-outlook',
    title: 'Minimalist Sales Report 2040',
    type: 'Avatar Video',
    status: 'Completed',
    aspectRatio: '16:9',
    durationSec: 72,
    updatedAt: '2026-12-11T14:10:00Z',
    createdAt: '2026-12-10T11:30:00Z',
    folder: 'Q4 Campaigns',
    thumbnail: SLIDE_SALES_1,
    scenes: [
      createDefaultStudioScene(
        1,
        'av-marieke',
        'vc-leanne',
        'Enterprise net retention reached 118 percent this quarter with strong momentum across automated video workflows.'
      ),
    ],
  },
];

export const INITIAL_UPLOADS: UploadedAsset[] = [
  {
    id: 'up-1',
    name: 'keynote-slide-deck-cover.svg',
    kind: 'image',
    sizeLabel: '420 KB',
    uploadedAt: '2026-12-13',
    previewUrl: SLIDE_FOCUS_1,
  },
  {
    id: 'up-2',
    name: 'product-launch-backdrop.svg',
    kind: 'image',
    sizeLabel: '518 KB',
    uploadedAt: '2026-12-12',
    previewUrl: SLIDE_MARKETING_1,
  },
  {
    id: 'up-3',
    name: 'sales-report-chart.svg',
    kind: 'image',
    sizeLabel: '390 KB',
    uploadedAt: '2026-12-10',
    previewUrl: SLIDE_SALES_1,
  },
];
