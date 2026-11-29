"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

import { cn } from "@/lib/utils";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_STORAGE_KEY = "kadi-install-dismissed-at";
const DISMISS_RESHOW_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Native install banner for Android/desktop Chrome (via `beforeinstallprompt`)
 * and an explicit "Add to Home Screen" hint for iOS Safari, which never fires
 * the native event. Hidden entirely once the app is running standalone.
 */
export function InstallPrompt({ className }: { className?: string }) {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [platform, setPlatform] = useState<"ios" | "other" | null>(null);
  const [dismissed, setDismissed] = useState(true);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean };
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || navigatorWithStandalone.standalone === true;
    if (standalone) {
      setInstalled(true);
      return;
    }

    try {
      const dismissedAt = Number(window.localStorage.getItem(DISMISS_STORAGE_KEY));
      if (Number.isFinite(dismissedAt) && dismissedAt > 0) {
        if (Date.now() - dismissedAt < DISMISS_RESHOW_DAYS * DAY_MS) {
          return; // stay hidden for the cool-off period
        }
      }
    } catch {
      // localStorage unavailable (private mode) — still show the banner
    }

    setDismissed(false);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    // iPadOS 13+ masquerades as desktop Safari; touch support gives it away.
    const isIpadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    setPlatform(isIos || isIpadOs ? "ios" : "other");

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = useCallback(() => {
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // storage unavailable — dismissal only lasts for this page view
    }
    setDismissed(true);
  }, []);

  const install = useCallback(async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    if (outcome === "accepted") {
      setInstalled(true);
    }
    setInstallEvent(null); // the event is single-use in every browser
  }, [installEvent]);

  if (installed || dismissed) return null;

  if (platform === "ios") {
    return (
      <div
        role="dialog"
        aria-label="Install Kadi Research Studio"
        className={cn(
          "no-print fixed inset-x-3 bottom-24 z-40 rounded-lg border border-line bg-paper p-3.5 shadow-lg",
          className,
        )}
      >
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-2 top-2 rounded-xs p-1 text-ink-muted hover:bg-paper-2 hover:text-ink"
          aria-label="Dismiss install hint"
        >
          <X className="size-3.5" />
        </button>
        <p className="text-[13px] font-medium text-ink">Install Kadi on your iPhone or iPad</p>
        <p className="mt-1 flex flex-wrap items-center gap-1 text-[12px] leading-relaxed text-ink-muted">
          Tap <Share className="inline size-3.5 shrink-0" /> Share, then <strong className="font-medium text-ink">Add to Home Screen</strong>.
        </p>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Install Kadi Research Studio"
      className={cn(
        "no-print fixed inset-x-3 bottom-24 z-40 flex items-center gap-3 rounded-lg border border-line bg-paper p-3.5 shadow-lg",
        className,
      )}
    >
      <div className="grid size-9 shrink-0 place-items-center rounded-md bg-accent font-serif text-[15px] font-semibold text-white">
        K
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium text-ink">Install Kadi Research Studio</p>
        <p className="text-[11.5px] text-ink-muted">Full screen, offline-ready, on your home screen.</p>
      </div>
      <button
        type="button"
        onClick={install}
        disabled={!installEvent}
        className="flex shrink-0 items-center gap-1.5 rounded-sm bg-accent px-3 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-accent-2 disabled:opacity-40"
      >
        <Download className="size-3.5" />
        Install
      </button>
      <button
        type="button"
        onClick={dismiss}
        className="shrink-0 rounded-xs p-1.5 text-ink-muted transition-colors hover:bg-paper-2 hover:text-ink"
        aria-label="Dismiss install prompt"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
