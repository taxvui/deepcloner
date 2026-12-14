import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { HeyGenPrismLogo } from '../../components/ui/BrandIcons';
import { Modal } from '../../components/ui/Modal';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

export const BrandHubPage: React.FC = () => {
  const brandKits = useHeyGenStore((s) => s.brandKits);
  const addBrandKit = useHeyGenStore((s) => s.addBrandKit);
  const pushToast = useHeyGenStore((s) => s.pushToast);

  const [modalOpen, setModalOpen] = useState(false);
  const [kitName, setKitName] = useState('');
  const [accentColor, setAccentColor] = useState('#00c4ff');

  return (
    <div className="pt-8 max-w-[1060px] space-y-6">
      {/* Header matching brand_hub_desktop_1440x900.png */}
      <div className="space-y-1.5 md:pr-36">
        <h1 className="font-display text-[28px] font-bold tracking-tight text-ink-title">
          Brand Systems
        </h1>
        <p className="text-[13.5px] text-ink-body">
          Brand systems keep every video consistent without restyling elements one by one.
        </p>
      </div>

      {/* Cards Grid: "+ Add new" Card + Brand Kit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
        <div
          onClick={() => setModalOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setModalOpen(true);
          }}
          className="flex h-[186px] cursor-pointer items-center justify-center rounded-[18px] border border-line-solid bg-surface-canvas hover:border-brand transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line-solid bg-white px-4 py-2 text-[13px] font-semibold text-ink-title shadow-subtle">
            <Plus className="h-4 w-4" />
            Add new
          </span>
        </div>

        {brandKits.map((kit) => (
          <div key={kit.id} className="space-y-2.5">
            <div
              onClick={() =>
                pushToast(kit.name, `Fonts: ${kit.headingFont} / ${kit.bodyFont} · Palette: ${kit.colors.join(', ')}`)
              }
              className="group relative flex h-[186px] cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] border border-line-solid bg-[#f5f6f8] shadow-subtle hover:shadow-elevated transition-all"
            >
              <div className="flex flex-1 items-center justify-center gap-2 px-6">
                <div className="font-display text-[36px] font-extrabold leading-[0.95] tracking-tight text-black text-right">
                  Hey
                  <br />
                  Gen
                </div>
                <HeyGenPrismLogo className="h-12 w-12" />
              </div>

              {/* Bottom 3-Color Swatch Strip */}
              <div className="grid h-6 grid-cols-3">
                {kit.colors.map((c, idx) => (
                  <div key={idx} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <p className="text-[14px] font-semibold text-ink-title px-0.5">{kit.name}</p>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Brand System" maxWidthClass="max-w-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addBrandKit(kitName || 'Acme Brand Kit', accentColor);
            setKitName('');
            setModalOpen(false);
            pushToast('Brand System added', 'Available inside AI Studio Brand panel.');
          }}
          className="px-6 pb-6 space-y-4"
        >
          <div>
            <label className="block text-[13px] font-medium text-ink-title mb-1" htmlFor="brand-kit-name">
              Brand System Name
            </label>
            <input
              id="brand-kit-name"
              type="text"
              required
              value={kitName}
              onChange={(e) => setKitName(e.target.value)}
              placeholder="e.g. Product Marketing Kit"
              className="w-full rounded-xl border border-line px-3.5 py-2 text-[13.5px] outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-ink-title mb-1" htmlFor="brand-kit-color">
              Primary Brand Accent
            </label>
            <div className="flex items-center gap-3">
              <input
                id="brand-kit-color"
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="h-10 w-14 cursor-pointer rounded-lg border border-line"
              />
              <span className="font-mono text-[13px] text-ink-body">{accentColor}</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-body"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-ink-title px-5 py-2 text-[13px] font-semibold text-white"
            >
              Create Brand Kit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
