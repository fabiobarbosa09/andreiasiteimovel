import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";
import { MetricCard } from "@/components/metric-card";
import { ReportBars } from "@/components/report-bars";
import { SectionTitle } from "@/components/section-title";
import { properties, reportBars } from "@/data/mock-data";

export default function RelatoriosPage() {
  const destaque = properties[0];

  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Diagnostico</span>
        <h1 className="page-title">Leitura comercial que ajuda a vender melhor.</h1>
        <p className="page-subtitle">
          O relatorio foi pensado para transformar a visita em argumento: o que encantou, o que
          travou percepcao de valor e o que a Andreia deve reforcar nas proximas abordagens.
        </p>
      </header>

      <div className="metric-grid">
        <MetricCard label="Visitas Consolidadas" value="31" hint="Base das ultimas 6 semanas" />
        <MetricCard label="Interesse Alto" value="48%" hint="Faixa mais forte em aptos de 120 a 150 m2" />
        <MetricCard label="Media Geral" value="4.4" hint="Notas do questionario pos-visita" />
      </div>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up" tone="dark">
          <SectionTitle title="Radar do Imovel Destaque" />
          <ReportBars bars={reportBars} />
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1" tone="warm">
          <div className="info-pair">
            <span className="label">Compartilhamento</span>
            <strong>Relatorio pronto para proprietario.</strong>
            <p className="page-subtitle">
              Linguagem mais visual, sem excesso de tecnicismo, para facilitar alinhamento com o
              proprietario e justificar proxima rodada de ajustes.
            </p>
          </div>
          <Link className="primary-button" href="/proprietario">
            Abrir Versao do Proprietario
          </Link>
        </GlassPanel>
      </div>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up">
          <SectionTitle title="Pontos Fortes" />
          <div className="list-block">
            {destaque.strengths.map((item) => (
              <div key={item} className="list-item">
                {item}
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1">
          <SectionTitle title="Oportunidades" />
          <div className="list-block">
            {destaque.opportunities.map((item) => (
              <div key={item} className="list-item">
                {item}
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
