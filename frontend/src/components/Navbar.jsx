import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Navbar.css";

export default function Navbar({ dark, onToggleDark }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">CK</div>
          <div>
            <div className="logo-title">Csákó Klíma</div>
            <div className="logo-subtitle">Klimatizálás &amp; Szerviz</div>
          </div>
        </Link>

        <ul className="navbar-links">
          <li><NavLink to="/" end>Főoldal</NavLink></li>
          <li><NavLink to="/webshop">Webshop</NavLink></li>
          <li><NavLink to="/idopontfoglalas">Időpontfoglalás</NavLink></li>
          <li><NavLink to="/kalkulator">Kalkulátor</NavLink></li>
          <li><NavLink to="/szamlazas">Számlázás</NavLink></li>
        </ul>

        <div className="navbar-actions">
          <button className="icon-button" aria-label="Sötét mód" onClick={onToggleDark}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button className="icon-button" aria-label="Kosár">🛒</button>

          {user ? (
            <>
              <span className="navbar-user">{user.name}</span>
              <button className="admin-button" onClick={handleLogout}>Kilépés</button>
            </>
          ) : (
            <Link to="/bejelentkezes" className="login-link">Belépés</Link>
          )}

          <button className="admin-button">Admin</button>
        </div>
      </div>
    </nav>
  );
}