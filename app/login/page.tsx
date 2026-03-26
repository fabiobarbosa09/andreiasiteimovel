import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";

export default function LoginPage() {
  return (
    <div className="auth-shell">
      <GlassPanel className="auth-card fade-up" tone="dark">
        <div className="brand-mark">
          <span className="brand-mark__dot" aria-hidden="true" />
          Link House
        </div>

        <div className="info-pair">
          <span className="eyebrow">PWA Instalavel</span>
          <h1 className="ambient-title">Visitas que convertem.</h1>
          <p className="page-subtitle">
            App imobiliario com visual premium, pronto para instalar no celular e operar sem loja.
          </p>
        </div>

        <div className="form-grid">
          <label className="field field--full">
            <span className="label">Email</span>
            <input
              className="input"
              autoComplete="email"
              defaultValue="andreia@linkhouse.com"
              name="email"
              placeholder="email@dominio.com"
              spellCheck={false}
              type="email"
            />
          </label>

          <label className="field field--full">
            <span className="label">Senha</span>
            <input
              className="input"
              autoComplete="current-password"
              defaultValue="123456"
              name="password"
              placeholder="Sua senha..."
              type="password"
            />
          </label>
        </div>

        <div className="page-actions">
          <Link className="primary-button" href="/dashboard">
            Entrar
          </Link>
          <Link className="secondary-button" href="/proprietario">
            Entrar como Proprietario
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
}
