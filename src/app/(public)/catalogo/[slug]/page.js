import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, BookOpen, UserRound } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatStatus } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function BookDetailPage({ params }) {
  const { slug } = await params;
  const book = await prisma.libro.findUnique({ where: { slug }, include: { autores: { include: { autor: true }, orderBy: { orden: "asc" } }, ejemplares: { include: { biblioteca: true }, orderBy: { biblioteca: { nombre: "asc" } } } } });
  if (!book) notFound();
  const available = book.ejemplares.filter((copy) => copy.estado === "DISPONIBLE").length;
  return <div className="detail-page"><div className="container"><Link href="/catalogo" className="back-link"><ArrowLeft size={16}/> Volver al catálogo</Link><div className="book-detail-grid"><div className="detail-cover"><Image src={book.portadaUrl || "/images/book-placeholder.svg"} alt={`Portada de ${book.titulo}`} fill priority sizes="(max-width: 800px) 80vw, 420px"/></div><div className="detail-copy"><span className="eyebrow">{book.genero} {book.destacado ? "· SELECCIÓN BOOKVERSE" : ""}</span><h1>{book.titulo}</h1><p className="detail-authors"><UserRound size={17}/>{book.autores.map((entry) => <Link key={entry.autorId} href={`/autores/${entry.autorId}`}>{entry.autor.nombre} {entry.autor.apellidos}</Link>)}</p><p className="detail-description">{book.sinopsis}</p><div className="book-meta"><span><small>ISBN</small><strong>{book.isbn}</strong></span><span><small>Editorial</small><strong>{book.editorial || "No especificada"}</strong></span><span><small>Publicación</small><strong>{book.anioPublicacion || "—"}</strong></span></div><div className="availability-summary"><span className={`availability-dot ${available ? "green" : "muted"}`}/><strong>{available} ejemplares disponibles</strong><small>de {book.ejemplares.length} registrados en la red</small></div></div></div>
      <section className="availability-section"><div className="section-heading"><div><span className="eyebrow">DISPONIBILIDAD EN LA RED</span><h2>Encuéntralo cerca de ti</h2></div></div>{book.ejemplares.length ? <div className="availability-table">{book.ejemplares.map((copy) => <div className="availability-row" key={copy.id}><div className="branch-icon"><MapPin size={18}/></div><div className="availability-branch"><strong>{copy.biblioteca.nombre}</strong><small>{copy.biblioteca.localidad} · {copy.biblioteca.direccion}</small></div><span className={`status-pill status-${copy.estado.toLowerCase()}`}>{formatStatus(copy.estado)}</span></div>)}</div> : <div className="empty-card"><BookOpen size={26}/><h3>Aún no hay ejemplares registrados</h3><p>Este título forma parte del catálogo, pero todavía no tiene copias físicas en la red.</p></div>}</section>
    </div></div>;
}
