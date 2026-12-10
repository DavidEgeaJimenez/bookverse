import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Mail, Clock, BookOpen } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatStatus } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function LibraryDetailPage({ params }) {
  const { slug } = await params;
  const library = await prisma.biblioteca.findUnique({ where: { slug }, include: { ejemplares: { include: { libro: { include: { autores: { include: { autor: true } } } } }, orderBy: { libro: { titulo: "asc" } } } } });
  if (!library) notFound();
  const grouped = new Map();
  for (const copy of library.ejemplares) {
    if (!grouped.has(copy.libroId)) grouped.set(copy.libroId, { libro: copy.libro, copies: [] });
    grouped.get(copy.libroId).copies.push(copy);
  }
  return <div className="page-shell"><div className="container"><Link href="/bibliotecas" className="back-link"><ArrowLeft size={16}/> Volver a bibliotecas</Link><section className="library-hero-detail"><div className="library-hero-image">{library.imagenUrl ? <Image src={library.imagenUrl} alt={library.nombre} fill priority sizes="50vw"/> : <Image src="/images/hero-library.svg" alt="Interior de biblioteca" fill priority sizes="50vw"/>}</div><div className="library-hero-copy"><span className="eyebrow"><MapPin size={13}/>{library.localidad}</span><h1>{library.nombre}</h1><p>{library.descripcion}</p><div className="library-contact"><span><MapPin size={16}/>{library.direccion}</span>{library.telefono && <span><Phone size={16}/>{library.telefono}</span>}{library.email && <span><Mail size={16}/>{library.email}</span>}{library.horario && <span><Clock size={16}/>{library.horario}</span>}</div><div className="library-total"><strong>{library.ejemplares.length}</strong><span>ejemplares registrados en esta sucursal</span></div></div></section>
    <section className="section library-books"><div className="section-heading"><div><span className="eyebrow">CATÁLOGO DE LA SUCURSAL</span><h2>Libros disponibles aquí</h2></div></div>{grouped.size ? <div className="local-books">{Array.from(grouped.values()).map(({ libro, copies }) => <article className="local-book-row" key={libro.id}><div className="local-book-cover"><Image src={libro.portadaUrl || "/images/book-placeholder.svg"} alt={libro.titulo} fill sizes="90px"/></div><div className="local-book-info"><span className="eyebrow">{libro.genero}</span><h3><Link href={`/catalogo/${libro.slug}`}>{libro.titulo}</Link></h3><p>{libro.autores.map((entry) => `${entry.autor.nombre} ${entry.autor.apellidos}`).join(", ")}</p></div><div className="local-copy-status"><strong>{copies.filter((copy) => copy.estado === "DISPONIBLE").length} disponibles</strong><small>{copies.length} en total</small><span className={`status-pill status-${copies.some((copy) => copy.estado === "DISPONIBLE") ? "disponible" : "prestado"}`}>{copies.some((copy) => copy.estado === "DISPONIBLE") ? "Disponible" : formatStatus(copies[0].estado)}</span></div></article>)}</div> : <div className="empty-card"><BookOpen size={28}/><h3>Esta biblioteca todavía no tiene ejemplares</h3><p>El catálogo compartido puede consultarse igualmente desde la sección de libros.</p><Link className="text-link" href="/catalogo">Explorar catálogo</Link></div>}</section>
  </div></div>;
}
