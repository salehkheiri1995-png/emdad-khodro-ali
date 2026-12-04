"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const DISMISS_KEY = "emdad-install-dismissed";

export default function InstallApp() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem(DISMISS_KEY) === "1") return;

    const isIosDevice = /iPad|iPhone|iPod/.test(window.navigator.userAgent);
    setIsIos(isIosDevice);

    if (isIosDevice) {
      setVisible(true);
      return;
    }

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
      setVisible(true);
    };
    const handleInstalled = () => {
      setVisible(false);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handlePrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function install() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    await promptEvent.userChoice;
    setVisible(false);
    setPromptEvent(null);
  }

  function dismiss() {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black text-white">نصب اپلیکیشن امداد خودرو هشترود</p>
          <p className="mt-1 text-xs leading-6 text-white/60">
            {isIos
              ? "در Safari دکمه Share را بزنید و Add to Home Screen را انتخاب کنید."
              : "برای دسترسی سریع‌تر، اپ را روی صفحه اصلی نصب کنید."}
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="بستن پیشنهاد نصب"
          className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
        >
          <X size={15} />
        </button>
      </div>

      {!isIos && promptEvent && (
        <button
          type="button"
          onClick={install}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-amber px-4 py-2 text-xs font-black text-ink hover:bg-amber/90"
        >
          <Download size={15} />
          نصب اپلیکیشن
        </button>
      )}
      {isIos && (
        <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-[11px] font-bold text-white">
          <Share size={14} />
          Share → Add to Home Screen
        </span>
      )}
    </div>
  );
}
