import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../useAuth";
import { AuthShell } from "../components/ui";
import { RISK_PROFILE_LABELS, type RiskProfile } from "../types";

const PROFILE_DESCRIPTIONS: Record<RiskProfile, string> = {
  conservative: "Tylko największe spółki (WIG20), bez najbardziej zmiennych, niskie limity koncentracji.",
  balanced: "Spółki z WIG20 i mWIG40, umiarkowane limity koncentracji.",
  dynamic: "Spółki z WIG20 i mWIG40, wyższe limity koncentracji.",
};

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [riskProfile, setRiskProfile] = useState<RiskProfile>("balanced");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register(email, password, riskProfile);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nie udało się utworzyć konta");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <form className="card auth-form" onSubmit={handleSubmit}>
        <h1>Utwórz konto</h1>
        <p className="muted subtitle">Wybierz profil ryzyka – na jego podstawie model dobierze rekomendacje.</p>
        <label>
          E-mail
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </label>
        <label>
          Hasło (min. 8 znaków)
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
        </label>
        <fieldset className="profile-options" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="muted" style={{ fontWeight: 500, color: "var(--text-2)", fontSize: "0.825rem", marginBottom: 6 }}>
            Profil ryzyka
          </legend>
          {(Object.keys(RISK_PROFILE_LABELS) as RiskProfile[]).map((p) => (
            <label key={p} className={`profile-option ${riskProfile === p ? "selected" : ""}`}>
              <input
                type="radio" name="risk_profile" value={p}
                checked={riskProfile === p} onChange={() => setRiskProfile(p)}
              />
              <span>
                <strong>{RISK_PROFILE_LABELS[p]}</strong>
                {PROFILE_DESCRIPTIONS[p]}
              </span>
            </label>
          ))}
        </fieldset>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Tworzenie konta…" : "Utwórz konto"}
        </button>
        <p className="muted switch">
          Masz już konto? <Link to="/login">Zaloguj się</Link>
        </p>
      </form>
    </AuthShell>
  );
}