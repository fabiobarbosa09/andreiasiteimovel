import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";

export default function QuestionnaireSentPage() {
  return (
    <div className="terminal-shell">
      <GlassPanel className="terminal-card fade-up" tone="warm">
        <div className="check-badge" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <path
              d="m5 12.5 4.2 4.2L19 7.4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="info-pair">
          <span className="eyebrow">Avaliacao Concluida</span>
          <h1 className="ambient-title">Obrigado.</h1>
          <p className="page-subtitle">
            Sua avaliacao foi enviada com sucesso e ja entra no diagnostico do imovel.
          </p>
        </div>

        <Link className="primary-button" href="/login">
          Voltar ao App
        </Link>
      </GlassPanel>
    </div>
  );
}
