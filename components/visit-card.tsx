import Link from "next/link";

import type { Visit } from "@/data/mock-data";
import { StatusPill } from "@/components/status-pill";

type VisitCardProps = {
  visit: Visit;
};

export function VisitCard({ visit }: VisitCardProps) {
  return (
    <Link className="visit-card fade-up" href={`/imoveis/${visit.propertySlug}`}>
      <div className="visit-card__header">
        <div className="info-pair">
          <span className="label">{visit.id}</span>
          <h3>{visit.propertyName}</h3>
        </div>
        <StatusPill value={visit.status} />
      </div>

      <div className="visit-card__body">
        <div className="info-row">
          <div className="info-pair">
            <span className="label">Visitante</span>
            <strong>{visit.visitorName}</strong>
          </div>
          <span className="microcopy">{visit.visitorPhone}</span>
        </div>

        <div className="info-row">
          <div className="info-pair">
            <span className="label">Agenda</span>
            <strong>{visit.scheduledFor}</strong>
          </div>
          <StatusPill value={visit.sentiment} />
        </div>

        <p className="microcopy">{visit.ownerReply}</p>
      </div>
    </Link>
  );
}
