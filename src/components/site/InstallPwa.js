"use client";
import { useEffect } from "react";

export default function InstallPwa() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error) => console.error("No se pudo registrar el Service Worker:", error));
    }
  }, []);
  return null;
}
