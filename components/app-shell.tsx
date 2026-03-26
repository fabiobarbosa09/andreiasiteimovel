import Link from "next/link";

import { BottomNav } from "@/components/bottom-nav";
import { InstallBanner } from "@/components/install-banner";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-frame">
      <InstallBanner />

      <main className="app-content" id="main-content">
        {children}
      </main>

      <Link className="floating-action" href="/visitas/nova" aria-label="Agendar nova visita">
        +
      </Link>
      <BottomNav />
    </div>
  );
}
