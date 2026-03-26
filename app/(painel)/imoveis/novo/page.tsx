import { GlassPanel } from "@/components/glass-panel";

export default function NovoImovelPage() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Cadastro</span>
        <h1 className="page-title">Novo imovel com fluxo claro e sem friccao.</h1>
        <p className="page-subtitle">
          A tela foi montada para caber no ritmo da Andreia: dados objetivos, seccoes curtas e
          CTA principal sempre evidente.
        </p>
      </header>

      <GlassPanel className="hero-card fade-up">
        <div className="stepper">
          <div className="stepper__bar" aria-hidden="true">
            <span className="is-active" />
            <span className="is-active" />
            <span />
            <span />
          </div>
          <div className="info-pair">
            <span className="label">Etapa 1</span>
            <strong>Informacoes basicas e perfil do imovel</strong>
          </div>
        </div>

        <div className="form-grid">
          <label className="field">
            <span className="label">Tipo</span>
            <select className="select" defaultValue="Apartamento" name="tipo">
              <option>Apartamento</option>
              <option>Casa em condominio</option>
              <option>Loft</option>
              <option>Cobertura</option>
            </select>
          </label>

          <label className="field">
            <span className="label">Endereco</span>
            <input
              className="input"
              defaultValue="Rua Hugo Lange, 441"
              name="endereco"
              placeholder="Rua, numero e complemento..."
              type="text"
            />
          </label>

          <label className="field">
            <span className="label">Preco</span>
            <input
              className="input"
              defaultValue="R$ 1.280.000"
              inputMode="numeric"
              name="preco"
              placeholder="R$ 0,00"
              type="text"
            />
          </label>

          <label className="field">
            <span className="label">Condominio</span>
            <input
              className="input"
              defaultValue="R$ 980"
              inputMode="numeric"
              name="condominio"
              placeholder="R$ 0,00"
              type="text"
            />
          </label>

          <label className="field">
            <span className="label">Quartos</span>
            <input className="input" defaultValue="3" inputMode="numeric" name="quartos" type="text" />
          </label>

          <label className="field">
            <span className="label">Banhos</span>
            <input className="input" defaultValue="3" inputMode="numeric" name="banhos" type="text" />
          </label>

          <label className="field">
            <span className="label">Area</span>
            <input className="input" defaultValue="142 m2" inputMode="numeric" name="area" type="text" />
          </label>

          <label className="field">
            <span className="label">Vagas</span>
            <input className="input" defaultValue="2" inputMode="numeric" name="vagas" type="text" />
          </label>

          <label className="field field--full">
            <span className="label">Observacoes</span>
            <textarea
              className="textarea"
              defaultValue="Imovel com excelente leitura visual. Vale investir em foto de fachada noturna."
              name="observacoes"
            />
          </label>
        </div>

        <div className="page-actions">
          <button className="secondary-button" type="button">
            Salvar Rascunho
          </button>
          <button className="primary-button" type="button">
            Publicar Imovel
          </button>
        </div>
      </GlassPanel>
    </div>
  );
}
