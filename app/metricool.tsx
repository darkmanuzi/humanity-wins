"use client";

import { useEffect, useRef, useState } from "react";

const preferenceKey = "humanity-wins-analytics";
type Choice = "allow" | "decline";

export default function Metricool() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const settings = useRef<HTMLDetailsElement>(null);
  const recordedPage = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(preferenceKey);
      if (stored === "allow" || stored === "decline") setChoice(stored);
    } catch {
      // A visitor can still choose for the current page.
    }
  }, []);

  useEffect(() => {
    if (choice !== "allow" || recordedPage.current) return;

    const script = document.createElement("script");
    script.src = "https://tracker.metricool.com/resources/be.js";
    script.async = true;
    script.onload = () => {
      const tracker = (window as Window & {
        beTracker?: { t: (options: { hash: string }) => void };
      }).beTracker;

      if (tracker) {
        tracker.t({ hash: "1266fa04b715c4f1cf458ea55b66cef4" });
        recordedPage.current = true;
      }
    };
    document.head.append(script);

    return () => {
      script.onload = null;
      script.remove();
    };
  }, [choice]);

  function saveChoice(value: Choice) {
    try {
      window.localStorage.setItem(preferenceKey, value);
    } catch {
      // Apply the choice in memory when storage is blocked.
    }
    setChoice(value);
    settings.current?.querySelector("summary")?.focus();
  }

  return (
    <aside aria-label="Besuchsstatistik" className="analyticsSettings">
      <details ref={settings}>
        <summary>Statistik-Einstellungen / Analytics settings</summary>
        <p>Mit deiner Zustimmung misst Metricool die Seitenaufrufe. You can allow or disable visitor analytics here.</p>
        <button type="button" aria-pressed={choice === "allow"} onClick={() => saveChoice("allow")}>
          Erlauben / Allow
        </button>
        <button type="button" aria-pressed={choice === "decline"} onClick={() => saveChoice("decline")}>
          Deaktivieren / Disable
        </button>
        <a href="/datenschutz/">Datenschutz / Privacy</a>
      </details>
    </aside>
  );
}
