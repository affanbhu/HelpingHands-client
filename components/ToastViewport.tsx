"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

type ToastData = {
  message: string;
  type: "success" | "error";
};

export default function ToastViewport() {
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function handleToast(event: Event) {
      const customEvent = event as CustomEvent<ToastData>;
      const nextToast = customEvent.detail;

      if (!nextToast?.message) return;

      clearTimeout(timeout);
      setToast(nextToast);

      timeout = setTimeout(() => {
        setToast(null);
      }, 4000);
    }

    window.addEventListener("helpinghands:toast", handleToast);

    return () => {
      window.removeEventListener("helpinghands:toast", handleToast);
      clearTimeout(timeout);
    };
  }, []);

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-5 top-5 z-[100] flex max-w-sm items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-xl ${
        isSuccess ? "bg-[#174B38]" : "bg-red-600"
      }`}
    >
      {isSuccess ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
      <span className="flex-1">{toast.message}</span>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => setToast(null)}
        className="rounded-md p-1 transition hover:bg-white/15"
      >
        <X size={17} />
      </button>
    </div>
  );
}
