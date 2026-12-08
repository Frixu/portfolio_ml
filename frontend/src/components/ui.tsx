// Drobne, czysto wizualne elementy interfejsu (bez logiki)
import type { ReactNode } from "react";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg {...svgProps} stroke="#fff" strokeWidth={2.5}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M14 7h7v7" />
      </svg>
    </span>
  );
}

export function LogoContent() {
  return (
    <>
      <LogoMark />
      Portfolio ML
      <span className="logo-tag">GPW</span>
    </>
  );
}

export const WalletIcon = () => (
  <svg {...svgProps}>
    <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v4h-4a2 2 0 0 0 0 4h4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
  </svg>
);

export const ArrowRightIcon = () => (
  <svg {...svgProps} width={18} height={18}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const ArrowLeftIcon = () => (
  <svg {...svgProps} width={16} height={16}><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
);

export const CheckIcon = () => (
  <svg {...svgProps}><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></svg>
);

export const InfoIcon = () => (
  <svg {...svgProps}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
);

export function Loading({ children = "Ładowanie…" }: { children?: ReactNode }) {
  return (
    <div className="loading"><span className="spinner" />{children}</div>
  );
}

/** Wspólna rama ekranów logowania i rejestracji: panel marki + formularz. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="auth-page">
      <aside className="auth-brand">
        <span className="logo"><LogoContent /></span>
        <div className="auth-brand-body">
          <h2>Inteligentne zarządzanie portfelem akcji z GPW</h2>
          <p>Śledź swoje inwestycje i otrzymuj rekomendacje oparte na modelu uczenia maszynowego, dopasowane do Twojego profilu ryzyka.</p>
          <ul className="feature-list">
            <li><CheckIcon />Bieżąca wycena pozycji i zysków w spółkach z WIG20 i mWIG40</li>
            <li><CheckIcon />Analiza struktury portfela według sektorów</li>
            <li><CheckIcon />Rekomendacje ML z uzasadnieniem każdej propozycji</li>
          </ul>
        </div>
        <span className="auth-brand-foot">Narzędzie edukacyjne – nie stanowi rekomendacji inwestycyjnej.</span>
      </aside>
      <main className="auth-main">{children}</main>
    </div>
  );
}
