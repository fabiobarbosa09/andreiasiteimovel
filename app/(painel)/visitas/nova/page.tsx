import { GlassPanel } from "@/components/glass-panel";
import { properties, upcomingSlots } from "@/data/mock-data";

export default function NovaVisitaPage() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Agendamento</span>
        <h1 className="page-title">Agendar visita em quatro passos fluidos.</h1>
        <p className="page-subtitle">
          Calendario visual, blocos de horario e resumo final para que o pedido saia claro para o
          proprietario desde o primeiro toque.
        </p>
      </header>

      <GlassPanel className="hero-card fade-up" tone="dark">
        <div className="stepper">
          <div className="stepper__bar" aria-hidden="true">
            <span className="is-active" />
            <span className="is-active" />
            <span className="is-active" />
            <span />
          </div>
          <div className="info-pair">
            <span className="label">Etapa 3</span>
            <strong>Escolha o imovel, registre o visitante e confirme o melhor horario.</strong>
          </div>
        </div>

        <div className="form-grid">
          <label className="field field--full">
            <span className="label">Imovel</span>
            <select className="select" defaultValue={properties[0].name} name="imovel">
              {properties.map((property) => (
                <option key={property.slug}>{property.name}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="label">Visitante</span>
            <input
              className="input"
              autoComplete="name"
              defaultValue="Julia Mendes"
              name="visitante"
              placeholder="Nome completo..."
              type="text"
            />
          </label>

          <label className="field">
            <span className="label">Telefone</span>
            <input
              className="input"
              autoComplete="tel"
              defaultValue="(41) 99800-1122"
              inputMode="tel"
              name="telefone"
              placeholder="(00) 00000-0000"
              spellCheck={false}
              type="tel"
            />
          </label>

          <label className="field">
            <span className="label">Email</span>
            <input
              className="input"
              autoComplete="email"
              defaultValue="julia@email.com"
              name="email"
              placeholder="email@dominio.com"
              spellCheck={false}
              type="email"
            />
          </label>

          <label className="field">
            <span className="label">Data</span>
            <input className="input" defaultValue="28/03/2026" name="data" type="text" />
          </label>
        </div>

        <div className="info-pair">
          <span className="label">Horarios sugeridos</span>
          <div className="slot-grid">
            {upcomingSlots.map((slot, index) => (
              <button
                key={slot}
                className={`slot-button ${index === 4 ? "is-selected" : ""}`}
                type="button"
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="page-actions">
          <button className="secondary-button" type="button">
            Salvar para Depois
          </button>
          <button className="primary-button" type="button">
            Confirmar Agendamento
          </button>
        </div>
      </GlassPanel>
    </div>
  );
}
