"use client";

import { useEffect, useMemo, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

function isStandaloneMode() {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

export function InstallBanner() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [canShowIosHint, setCanShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || isStandaloneMode()) {
      return;
    }

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(userAgent);
    const isSafari = /safari/.test(userAgent) && !/crios|fxios|edgios/.test(userAgent);
    setCanShowIosHint(isIos && isSafari);

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const shouldRender = useMemo(() => {
    if (dismissed || isStandaloneMode()) {
      return false;
    }

    return Boolean(promptEvent || canShowIosHint);
  }, [canShowIosHint, dismissed, promptEvent]);

  if (!shouldRender) {
    return null;
  }

  async function handleInstall() {
    if (!promptEvent) {
      return;
    }

    await promptEvent.prompt();
    await promptEvent.userChoice;
    setPromptEvent(null);
    setDismissed(true);
  }

  return (
    <div className="install-banner border-gradient" aria-live="polite">
      <div className="install-banner__content">
        <span className="label">Modo App</span>
        <strong>Instale o Link House na tela inicial.</strong>
        <span className="microcopy">
          {promptEvent
            ? "Abra como app e ganhe acesso mais rapido, com visual sem barra do navegador."
            : "No iPhone: toque em Compartilhar e depois em Adicionar a Tela Inicial."}
        </span>
      </div>

      <div className="page-actions">
        {promptEvent ? (
          <button className="primary-button" onClick={handleInstall} type="button">
            Instalar Agora
          </button>
        ) : null}

        <button className="ghost-button" onClick={() => setDismissed(true)} type="button">
          Agora nao
        </button>
      </div>
    </div>
  );
}
