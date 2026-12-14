import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Download, Mic, MoreHorizontal, Pause, Play, Search, Wand2 } from 'lucide-react';
import { VOICES_DATA } from '../../data/mockData';
import { useHeyGenStore } from '../../stores/useHeyGenStore';
import { useAudioPreview } from '../../hooks/useAudioPreview';
import { Modal } from '../../components/ui/Modal';

export const VoicesPage: React.FC = () => {
  const navigate = useNavigate();
  const customVoices = useHeyGenStore((s) => s.customVoices);
  const voices = useMemo(() => [...customVoices, ...VOICES_DATA], [customVoices]);
  const addCustomVoice = useHeyGenStore((s) => s.addCustomVoice);
  const openBlankStudio = useHeyGenStore((s) => s.openBlankStudio);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const { playingId, togglePlay } = useAudioPreview();

  const [tab, setTab] = useState<'my' | 'public'>('public');
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('All languages');
  const [gender, setGender] = useState<'All genders' | 'Female' | 'Male'>('All genders');
  const [ageFilter, setAgeFilter] = useState<string>('All');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [createVoiceOpen, setCreateVoiceOpen] = useState(false);
  const [newVoiceName, setNewVoiceName] = useState('');
  const [newVoiceLang, setNewVoiceLang] = useState('English (United States)');
  const [newVoiceGender, setNewVoiceGender] = useState<'Female' | 'Male'>('Female');

  const languages = useMemo(
    () => ['All languages', ...Array.from(new Set(voices.map((v) => v.language)))],
    [voices]
  );

  const filteredVoices = useMemo(() => {
    return voices.filter((v) => {
      if (tab === 'my' && !v.isCustom) return false;
      if (language !== 'All languages' && v.language !== language) return false;
      if (gender !== 'All genders' && v.gender !== gender) return false;
      if (ageFilter !== 'All' && v.age !== ageFilter) return false;
      if (search.trim() && !v.name.toLowerCase().includes(search.trim().toLowerCase())) return false;
      return true;
    });
  }, [voices, tab, language, gender, ageFilter, search]);

  return (
    <div className="pt-7 md:pt-9 max-w-[1060px] space-y-7">
      {/* Top 3 Action Pill Cards (matches ai_voice_desktop_1440x900.png) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:pr-28">
        <button
          type="button"
          onClick={() => setCreateVoiceOpen(true)}
          className="flex h-[68px] items-center gap-3.5 rounded-full bg-surface-canvas border border-line-solid px-5 hover:border-brand/60 hover:bg-white transition-all text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-subtle text-ink-title">
            <Mic className="h-4 w-4" />
          </span>
          <span className="text-[14px] font-semibold text-ink-title">Create your HeyGen voice</span>
        </button>

        <button
          type="button"
          onClick={() => setCreateVoiceOpen(true)}
          className="flex h-[68px] items-center gap-3.5 rounded-full bg-surface-canvas border border-line-solid px-5 hover:border-brand/60 hover:bg-white transition-all text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-subtle text-ink-title">
            <Wand2 className="h-4 w-4" />
          </span>
          <span className="text-[14px] font-semibold text-ink-title">Design a voice</span>
        </button>

        <button
          type="button"
          onClick={() => pushToast('3rd-Party Voice Import', 'ElevenLabs & custom voice cloning require external API keys (mocked locally).')}
          className="flex h-[68px] items-center gap-3.5 rounded-full bg-surface-canvas border border-line-solid px-5 hover:border-brand/60 hover:bg-white transition-all text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-subtle text-ink-title">
            <Download className="h-4 w-4" />
          </span>
          <span className="text-[14px] font-semibold text-ink-title">Import from 3rd party</span>
        </button>
      </div>

      {/* Tabs: My voices | Public voices */}
      <div className="flex items-center gap-7 border-b border-line-solid">
        <button
          type="button"
          onClick={() => setTab('my')}
          className={`relative pb-2.5 text-[18px] font-bold ${
            tab === 'my' ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
          }`}
        >
          My voices
          {tab === 'my' && <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand" />}
        </button>
        <button
          type="button"
          onClick={() => setTab('public')}
          className={`relative pb-2.5 text-[18px] font-bold ${
            tab === 'public' ? 'text-ink-title' : 'text-ink-support hover:text-ink-title'
          }`}
        >
          Public voices
          {tab === 'public' && (
            <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand" />
          )}
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex h-[36px] w-full sm:w-[340px] items-center gap-2 rounded-full border border-line bg-white px-4 focus-within:border-brand">
          <Search className="h-4 w-4 text-ink-support" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search voices..."
            className="w-full bg-transparent text-[13px] outline-none"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Filter by language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="h-[36px] appearance-none rounded-full border border-line bg-white pl-4 pr-8 text-[13px] font-medium text-ink-title outline-none focus:border-brand"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-ink-support" />
        </div>

        <div className="relative">
          <select
            aria-label="Filter by gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as 'All genders' | 'Female' | 'Male')}
            className="h-[36px] appearance-none rounded-full border border-line bg-white pl-4 pr-8 text-[13px] font-medium text-ink-title outline-none focus:border-brand"
          >
            <option value="All genders">All genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-ink-support" />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex h-[36px] items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[13px] font-medium text-ink-title hover:bg-surface-canvas"
          >
            <span>{ageFilter === 'All' ? '0' : '1'} Filters</span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-support" />
          </button>
          {filtersOpen && (
            <div className="absolute left-0 top-11 z-40 w-52 rounded-2xl border border-line-solid bg-white p-2 shadow-elevated text-[13px]">
              <p className="px-2.5 py-1 text-[11px] font-semibold uppercase text-ink-support">Voice age</p>
              {['All', 'Young adult', 'Middle-aged', 'Old'].map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => {
                    setAgeFilter(age);
                    setFiltersOpen(false);
                  }}
                  className={`w-full rounded-xl px-2.5 py-1.5 text-left ${
                    ageFilter === age ? 'bg-brand-select font-semibold text-ink-title' : 'text-ink-body hover:bg-surface-canvas'
                  }`}
                >
                  {age === 'All' ? 'All ages' : age}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Voice List Rows */}
      {filteredVoices.length === 0 ? (
        <div className="rounded-2xl border border-line-solid bg-surface-canvas py-14 text-center space-y-3">
          <p className="text-[14px] text-ink-support">
            {tab === 'my' ? 'You have not created any custom voices yet.' : 'No voices match your filters.'}
          </p>
          {tab === 'my' && (
            <button
              type="button"
              onClick={() => setCreateVoiceOpen(true)}
              className="rounded-full bg-ink-title px-4 py-2 text-[13px] font-semibold text-white"
            >
              + Create Custom Voice
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-line-solid border-t border-b border-line-solid">
          {filteredVoices.map((voice) => {
            const isPlaying = playingId === voice.id;
            return (
              <div
                key={voice.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 px-2 hover:bg-surface-canvas/60 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      togglePlay(
                        voice.id,
                        `Hi there, this is ${voice.name}, ready for your HeyGen Studio scene.`,
                        voice.pitchHz
                      )
                    }
                    aria-label={isPlaying ? `Pause ${voice.name}` : `Play ${voice.name}`}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isPlaying ? 'bg-brand text-ink-title' : 'bg-surface-canvas text-ink-title hover:bg-line-solid'
                    }`}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                  </button>

                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink-title">{voice.name}</p>
                    <p className="truncate text-[12.5px] text-ink-support">
                      {voice.language} • {voice.tags.join(', ')}, {voice.gender}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      openBlankStudio({ voiceId: voice.id });
                      pushToast('Voice loaded in Studio', `Selected "${voice.name}"`);
                      navigate('/create-v4/draft');
                    }}
                    className="rounded-full border border-line bg-white px-4 py-1.5 text-[12.5px] font-semibold text-ink-title hover:bg-surface-canvas"
                  >
                    Edit voice
                  </button>
                  <button
                    type="button"
                    onClick={() => pushToast(voice.name, `${voice.useCase} · ${voice.age}`)}
                    aria-label={`More options for ${voice.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-ink-support hover:bg-surface-canvas hover:text-ink-title"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Voice Modal */}
      <Modal
        open={createVoiceOpen}
        onClose={() => setCreateVoiceOpen(false)}
        title="Design a Voice (Local Mock)"
        maxWidthClass="max-w-md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addCustomVoice(newVoiceName || 'Studio Custom Voice', newVoiceLang, newVoiceGender);
            setNewVoiceName('');
            setCreateVoiceOpen(false);
            setTab('my');
            pushToast('Voice created', 'Saved custom voice profile to My voices.');
          }}
          className="px-6 pb-6 space-y-4"
        >
          <div>
            <label className="block text-[13px] font-medium text-ink-title mb-1" htmlFor="voice-name-input">
              Voice Name
            </label>
            <input
              id="voice-name-input"
              type="text"
              required
              value={newVoiceName}
              onChange={(e) => setNewVoiceName(e.target.value)}
              placeholder="e.g. Executive Narrator"
              className="w-full rounded-xl border border-line px-3.5 py-2 text-[13.5px] outline-none focus:border-brand"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-ink-title mb-1" htmlFor="voice-lang-input">
                Language
              </label>
              <select
                id="voice-lang-input"
                value={newVoiceLang}
                onChange={(e) => setNewVoiceLang(e.target.value)}
                className="w-full rounded-xl border border-line px-3 py-2 text-[13px]"
              >
                <option>English (United States)</option>
                <option>Vietnamese</option>
                <option>English (United Kingdom)</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-title mb-1" htmlFor="voice-gender-input">
                Gender
              </label>
              <select
                id="voice-gender-input"
                value={newVoiceGender}
                onChange={(e) => setNewVoiceGender(e.target.value as 'Female' | 'Male')}
                className="w-full rounded-xl border border-line px-3 py-2 text-[13px]"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateVoiceOpen(false)}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
            >
              Create Voice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
