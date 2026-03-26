import { cn } from "@/lib/cn";

type StatusPillProps = {
  value: string;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .replaceAll(" ", "-")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function StatusPill({ value }: StatusPillProps) {
  return <span className={cn("status-pill", `status-pill--${normalize(value)}`)}>{value}</span>;
}
