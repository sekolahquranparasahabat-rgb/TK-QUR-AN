import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none font-sans">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto p-4 rounded-2xl shadow-xl border flex items-start gap-3 animate-in slide-in-from-top-3 duration-200 ${
            t.type === 'success'
              ? 'bg-[#16423C] text-white border-[#BBD0CA]'
              : t.type === 'error'
              ? 'bg-[#8B2635] text-white border-[#D68C96]'
              : 'bg-[#2C3333] text-white border-[#6A7171]'
          }`}
        >
          {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#C7A351] shrink-0 mt-0.5" />}
          {t.type === 'error' && <AlertCircle className="w-5 h-5 text-[#FFAAA6] shrink-0 mt-0.5" />}
          {t.type === 'info' && <Info className="w-5 h-5 text-[#C7A351] shrink-0 mt-0.5" />}

          <div className="flex-1 text-xs font-medium leading-relaxed">
            {t.message}
          </div>

          <button
            onClick={() => dismissToast(t.id)}
            className="text-white/60 hover:text-white shrink-0 p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
