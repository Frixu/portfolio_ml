import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../useAuth";
import { RISK_PROFILE_LABELS } from "../types";
import { LogoContent } from "./ui";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo"><LogoContent /></Link>
          {user && (
            <div className="header-user">
              <span className="avatar">{user.email.charAt(0)}</span>
              <span className="user-meta">
                <span className="user-email">{user.email}</span>
                <span className="user-profile">Profil: {RISK_PROFILE_LABELS[user.risk_profile]}</span>
              </span>
              <button className="link-button" onClick={logout}>Wyloguj</button>
            </div>
          )}
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
