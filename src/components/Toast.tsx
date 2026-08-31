import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-pop-in pointer-events-none">
      <div className="bg-stone-900 text-stone-100 text-xs font-medium px-4 py-2.5 rounded-full shadow-float flex items-center gap-2 border border-stone-800">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        <span>{message}</span>
      </div>
    </div>
  );
};
