import Link from "next/link";
import { BookOpen, Menu, Search } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="BookVerse, inicio">
          <span className="brand-mark"><BookOpen size={23} strokeWidth={1.8} /></span>
          <span>book<span>verse</span><small>UNA RED DE BIBLIOTECAS</small></span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/bibliotecas">Bibliotecas</Link>
          <Link href="/autores">Autores</Link>
        </nav>
        <Link href="/catalogo" className="header-cta"><Search size={16}/> Explorar libros</Link>
        <details className="mobile-menu">
          <summary aria-label="Abrir menú"><Menu size={23}/></summary>
          <div className="mobile-menu-panel">
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/bibliotecas">Bibliotecas</Link>
            <Link href="/autores">Autores</Link>
            <Link href="/admin/login">Administración</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
