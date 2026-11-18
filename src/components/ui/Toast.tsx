import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
}

interface ToastContextValue {
  showToast: (title: string, description?: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (title: string, description?: string, type: ToastType = 'info') => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3800);
    },
    []
  );

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'pointer-events-auto p-4 rounded-md border shadow-float bg-surface flex items-start gap-3',
                toast.type === 'success' && 'border-emerald-300 text-ink',
                toast.type === 'error' && 'border-rose-300 text-ink',
                toast.type === 'info' && 'border-hairline text-ink'
              )}
            >
              {toast.type === 'success' && (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" strokeWidth={1.5} />
              )}
              {toast.type === 'error' && (
                <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" strokeWidth={1.5} />
              )}
              {toast.type === 'info' && (
                <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
              )}

              <div className="flex-1 text-left space-y-0.5">
                <p className="text-sm font-medium text-ink leading-tight">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-muted leading-relaxed">{toast.description}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-muted hover:text-ink transition-colors p-1 -mr-1"
                aria-label="Dismiss toast"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
