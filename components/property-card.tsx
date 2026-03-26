import Link from "next/link";

import type { Property } from "@/data/mock-data";
import { StatusPill } from "@/components/status-pill";

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link className="property-card fade-up" href={`/imoveis/${property.slug}`}>
      <div className="property-media">
        <img
          alt={`Imagem principal do imovel ${property.name}`}
          height={760}
          loading="lazy"
          src={property.cover}
          width={640}
        />
        <div className="property-overlay">
          <div className="info-pair">
            <span className="label">{property.type}</span>
            <h3>{property.name}</h3>
          </div>
          <StatusPill value={property.status} />
        </div>
      </div>

      <div className="property-card__body">
        <p className="microcopy">
          {property.neighborhood}, {property.city}
        </p>
        <div className="price-line">
          <strong>{property.price}</strong>
          <span>{property.visitsCount} visitas</span>
        </div>

        <div className="property-meta">
          <span>{property.area} m2</span>
          <span>{property.bedrooms} quartos</span>
          <span>{property.bathrooms} banhos</span>
          <span>{property.parkingSpots} vagas</span>
        </div>
      </div>
    </Link>
  );
}
