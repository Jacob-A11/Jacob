// import { useEffect } from "react";

// export function useload() {
//   useEffect(() => {
//     const controller = new AbortController();

//     fetch("/api/load", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         path: window.location.pathname + window.location.search,
//         referrer: document.referrer || "Direct",
//       }),
//       signal: controller.signal,
//       keepalive: true,
//     }).catch(() => {
//       // Ignore client-side errors so the UI never breaks
//     });

//     return () => controller.abort();
//   }, []);
// }




// src/hooks/useload.js
import { useEffect, useRef } from "react";

function getBrowserId() {
  if (typeof window === "undefined") return "unknown";

  const key = "portfolio_browser_id";
  let value = window.localStorage.getItem(key);

  if (!value) {
    value = `browser-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(key, value);
  }

  return value;
}

function getNextVisitNo() {
  if (typeof window === "undefined") return 1;

  const key = "portfolio_visit_no";
  const current = Number(window.localStorage.getItem(key) || "0") + 1;
  window.localStorage.setItem(key, String(current));
  return current;
}

export function useLoad() {
  const lastSentAtRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const COOLDOWN_MS = 10_000;
    const IGNORE_KEYS = new Set(["Shift", "Control", "Alt", "Meta"]);
    const browserId = getBrowserId();

    const sendVisitAlert = async (eventType) => {
      const now = Date.now();

      if (now - lastSentAtRef.current < COOLDOWN_MS) return;

      lastSentAtRef.current = now;

      const no = getNextVisitNo();

      try {
        await fetch("/api/visit-alert", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            no,
            browserId,
            eventType,
            path:
              window.location.pathname +
              window.location.search +
              window.location.hash,
            referrer: document.referrer || "Direct",
          }),
        });
      } catch {
        // no-op
      }
    };

    const handlePointerDown = () => {
      void sendVisitAlert("pointerdown");
    };

    const handleKeyDown = (event) => {
      if (event.repeat) return;
      if (IGNORE_KEYS.has(event.key)) return;
      void sendVisitAlert(`keydown:${event.key}`);
    };

    const handleScroll = () => {
      void sendVisitAlert("scroll");
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
}

export const useload = useLoad;