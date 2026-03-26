import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";
import { PropertyCard } from "@/components/property-card";
import { SectionTitle } from "@/components/section-title";
import { StatusPill } from "@/components/status-pill";
import { properties } from "@/data/mock-data";

export default function ImoveisPage() {
  const destaque = properties[1];

  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Portfolio</span>
        <h1 className="page-title">Imoveis com cara de boutique digital.</h1>
        <p className="page-subtitle">
          Estrutura pensada para leitura mobile, com cards visuais, filtros rapidos e aprofundamento
          em poucos toques.
        </p>

        <div className="chip-row">
          <button className="chip" type="button">
            Todos
          </button>
          <button className="chip" type="button">
            Apartamentos
          </button>
          <button className="chip" type="button">
            Casas
          </button>
          <button className="chip" type="button">
            Alto Padrao
          </button>
        </div>
      </header>

      <GlassPanel className="hero-card fade-up" tone="dark">
        <div className="info-row">
          <div className="info-pair">
            <span className="label">Curadoria da Semana</span>
            <strong>{destaque.name}</strong>
          </div>
          <StatusPill value={destaque.interest} />
        </div>

        <p className="page-subtitle">{destaque.summary}</p>

        <div className="summary-grid">
          <span className="tag">{destaque.price}</span>
          <span className="tag">{destaque.area} m2</span>
          <span className="tag">{destaque.bedrooms} quartos</span>
          <span className="tag">{destaque.address}</span>
        </div>

        <div className="page-actions">
          <Link className="primary-button" href={`/imoveis/${destaque.slug}`}>
            Ver Detalhe
          </Link>
          <Link className="secondary-button" href="/imoveis/novo">
            Cadastrar Novo
          </Link>
        </div>
      </GlassPanel>

      <SectionTitle
        description="A base visual aqui usa vidro, profundidade e tipografia mais editorial sem perder legibilidade."
        title="Lista de Imoveis"
      />

      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard key={property.slug} property={property} />
        ))}
      </div>
    </div>
  );
}
