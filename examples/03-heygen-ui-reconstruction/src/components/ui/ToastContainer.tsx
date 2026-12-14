import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useHeyGenStore } from '../../stores/useHeyGenStore';

export const ToastContainer: React.FC = () => {
  const toasts = useHeyGenStore((s) => s.toasts);
  const dismissToast = useHeyGenStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-ink-title text-white px-4 py-3 shadow-elevated border border-white/10"
        >
          <CheckCircle2 className="h-4 w-4 text-brand shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium leading-tight">{t.title}</p>
            {t.description && <p className="text-[12px] text-slate-300 mt-0.5 leading-snug">{t.description}</p>}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="text-slate-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
