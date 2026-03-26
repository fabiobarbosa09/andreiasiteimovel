"use client";

import { useEffect } from "react";

export function PwaInit() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Registration should never block the app shell.
    });
  }, []);

  return null;
}
