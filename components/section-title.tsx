import Link from "next/link";

type SectionTitleProps = {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
};

export function SectionTitle({
  title,
  description,
  actionHref,
  actionLabel,
}: SectionTitleProps) {
  return (
    <div className="section-title">
      <div className="info-pair">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>

      {actionHref && actionLabel ? (
        <Link className="ghost-button" href={actionHref}>
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
