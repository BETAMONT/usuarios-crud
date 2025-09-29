"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>Usuarios CRUD</h2>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link href="/" className="nav-link">Usuarios</Link>
        </li>
        <li className="nav-item">
          <Link href="/cargos" className="nav-link">Cargos</Link>
        </li>
        <li className="nav-item">
          <Link href="/cargos-usuarios" className="nav-link">Cargos Usuarios</Link>
        </li>
        <li className="nav-item">
          <Link href="/tickeos" className="nav-link">Tickeos</Link>
        </li>
      </ul>
    </nav>
  );
}