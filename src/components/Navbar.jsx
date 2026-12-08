import { NavLink } from "react-router-dom";
import logo from "./assets/Logo.png";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="Go to home">
        <img src={logo} className="logo" alt="Ubaid portfolio logo" />
      </NavLink>

      <nav aria-label="Primary navigation">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <a
        className="button button-primary"
        href="/public/Ubaid-Azmi.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Hire Me
      </a>
    </header>
  );
}

export default Navbar;
