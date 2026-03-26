import { GlassPanel } from "@/components/glass-panel";

export default function PerfilPage() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Perfil</span>
        <h1 className="page-title">Configuracoes com foco em rotina real.</h1>
        <p className="page-subtitle">
          Sem tela burocratica: apenas os ajustes que importam para notificacao, horarios e
          apresentacao profissional.
        </p>
      </header>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up" tone="warm">
          <div className="profile-header">
            <div className="info-pair">
              <span className="label">Corretora</span>
              <strong>Andreia Alves Moreira</strong>
              <p className="microcopy">CRECI 00.000 | Curitiba</p>
            </div>
            <span className="tag">Visitas que convertem</span>
          </div>

          <div className="summary-grid">
            <span className="tag">Push ativo</span>
            <span className="tag">WhatsApp prioritario</span>
            <span className="tag">Horario comercial estendido</span>
          </div>
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1" tone="dark">
          <div className="profile-stack">
            <div className="info-row">
              <span>Receber avisos de nova visita</span>
              <button className="chip" type="button">
                Ativo
              </button>
            </div>
            <div className="info-row">
              <span>Receber nova proposta de data</span>
              <button className="chip" type="button">
                Ativo
              </button>
            </div>
            <div className="info-row">
              <span>Resumo diario por email</span>
              <button className="chip" type="button">
                19:00
              </button>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
