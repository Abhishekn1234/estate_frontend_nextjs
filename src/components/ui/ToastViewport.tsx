"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { useToastStore, type ToastMessage } from "@/store/toastStore";

function ToastItem({ message }: { message: ToastMessage }) {
  const dismiss = useToastStore((state) => state.dismiss);
  const isSuccess = message.kind === "success";

  useEffect(() => {
    const timeout = window.setTimeout(
      () => dismiss(message.id),
      isSuccess ? 4500 : 6500,
    );
    return () => window.clearTimeout(timeout);
  }, [dismiss, isSuccess, message.id]);

  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={`pointer-events-auto flex w-full items-start gap-3 rounded-2xl border bg-white p-4 shadow-[0_20px_60px_-24px_rgba(16,39,27,0.35)] ${
        isSuccess ? "border-[#cfe3d2]" : "border-[#f0d1c6]"
      }`}
    >
      <Icon
        size={20}
        className={`mt-0.5 shrink-0 ${isSuccess ? "text-[#3d8052]" : "text-[#b35c43]"}`}
      />
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-bold ${isSuccess ? "text-[#285b3b]" : "text-[#874833]"}`}>
          {message.title}
        </p>
        {message.description && (
          <p className="mt-1 break-words text-xs leading-5 text-[#6f7a72]">
            {message.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => dismiss(message.id)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#77837a] transition hover:bg-[#f1f4f0] hover:text-[#344b3b]"
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default function ToastViewport() {
  const messages = useToastStore((state) => state.messages);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[76px] z-[100] mx-auto flex w-full max-w-lg flex-col gap-3 px-4 py-3 sm:inset-x-auto sm:right-5 sm:top-20 sm:px-0"
    >
      {messages.map((message) => (
        <ToastItem key={message.id} message={message} />
      ))}
    </div>
  );
}
