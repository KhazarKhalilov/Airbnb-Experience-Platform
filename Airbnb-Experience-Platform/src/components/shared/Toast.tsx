import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ---------------- TYPES ---------------- */

type ToastType = "info" | "success" | "error";

type Toast = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void;
};

/* ---------------- CONTEXT ---------------- */

const ToastCtx = createContext<ToastContextValue | null>(null);

/* ---------------- PROVIDER ---------------- */

type ToastProviderProps = {
  children: ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = "info") => {
    const toast: Toast = {
      id: Date.now(),
      message,
      type,
    };

    setToasts((prev) => [toast, ...prev]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 2500);
  };

  const value = useMemo<ToastContextValue>(
    () => ({ showToast }),
    []
  );

  return (
    <ToastCtx.Provider value={value}>
      {children}

      <div className="toastWrap">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------------- HOOK ---------------- */

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastCtx);

  if (!ctx) {
    return {
      showToast: () => {},
    };
  }

  return ctx;
}
