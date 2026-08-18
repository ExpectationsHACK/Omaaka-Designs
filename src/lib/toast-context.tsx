"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CheckCircleIcon, XCircleIcon, InfoIcon, XIcon } from "@/components/icons";

type ToastType = "success" | "error" | "info";
type ToastItem = { id: number; type: ToastType; message: string };

type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);
let idCounter = 0;

const styles: Record<ToastType, string> = {
  success: "bg-ink text-cream border-ink",
  error: "bg-red-600 text-white border-red-700",
  info: "bg-white text-ink border-line",
};

function ToastIcon({ type }: { type: ToastType }) {
  if (type === "success") return <CheckCircleIcon className="w-5 h-5 shrink-0" />;
  if (type === "error") return <XCircleIcon className="w-5 h-5 shrink-0" />;
  return <InfoIcon className="w-5 h-5 shrink-0" />;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      const id = ++idCounter;
      setToasts((t) => [...t, { id, type, message }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`flex items-start gap-3 px-4 py-3 shadow-lg border text-sm animate-omaaka-letter ${styles[t.type]}`}
            style={{ animationDuration: "0.3s" }}
          >
            <ToastIcon type={t.type} />
            <span className="flex-1 pt-0.5">{t.message}</span>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss"
              className="opacity-60 hover:opacity-100 transition-opacity shrink-0"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
