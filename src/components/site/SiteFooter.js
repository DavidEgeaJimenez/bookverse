import Link from "next/link";
import { BookOpen, MapPin, Camera, Mail } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark"><BookOpen size={22}/></span><span>book<span>verse</span><small>UNA RED DE BIBLIOTECAS</small></span></Link>
          <p>Un mismo universo de historias, muchas formas de descubrirlo. Encuentra tu próxima lectura en la biblioteca más cercana.</p>
        </div>
        <div><h3>Descubre</h3><Link href="/catalogo">Catálogo de libros</Link><Link href="/autores">Autores</Link><Link href="/bibliotecas">Nuestras bibliotecas</Link></div>
        <div><h3>BookVerse</h3><span><MapPin size={15}/> Andalucía, España</span><span><Mail size={15}/> hola@bookverse.es</span><span><Camera size={15}/> @bookverse</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} BookVerse. Proyecto académico de gestión de bibliotecas.</span><Link href="/admin/login">Acceso de administración</Link></div>
    </footer>
  );
}
