import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          #VANLIFE
        </NavLink>

        <div className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/vans">Vans</NavLink>
        </div>
      </nav>
    </header>
  );
}
