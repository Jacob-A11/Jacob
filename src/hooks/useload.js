import { useEffect } from "react";

export function useload() {
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/load", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        path: window.location.pathname + window.location.search,
        referrer: document.referrer || "Direct",
      }),
      signal: controller.signal,
      keepalive: true,
    }).catch(() => {
      // Ignore client-side errors so the UI never breaks
    });

    return () => controller.abort();
  }, []);
}