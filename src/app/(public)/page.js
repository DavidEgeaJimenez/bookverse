import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, LibraryBig, Users, Sparkles, MapPin } from "lucide-react";
import { prisma } from "@/lib/prisma";
import BookCard from "@/components/site/BookCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, bookCount, authorCount, libraryCount, copyCount, libraries] = await Promise.all([
    prisma.libro.findMany({ where: { destacado: true }, take: 4, orderBy: { updatedAt: "desc" }, include: { autores: { include: { autor: true } } } }),
    prisma.libro.count(), prisma.autor.count(), prisma.biblioteca.count(), prisma.ejemplar.count(),
    prisma.biblioteca.findMany({ take: 3, orderBy: { nombre: "asc" }, include: { _count: { select: { ejemplares: true } } } })
  ]);
  const numbers = [
    { value: bookCount, label: "títulos", icon: BookOpen },
    { value: authorCount, label: "autores", icon: Users },
    { value: libraryCount, label: "bibliotecas", icon: LibraryBig },
    { value: copyCount, label: "ejemplares", icon: Sparkles }
  ];
  return <>
    <section className="hero-section"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><span className="eyebrow-dot"/> UN UNIVERSO DE HISTORIAS</span><h1>Hay un libro<br/>esperando <em>por ti.</em></h1><p>Una red de bibliotecas, miles de historias y un mismo lugar para encontrarlas. Descubre tu próxima lectura en BookVerse.</p><div className="hero-actions"><Link href="/catalogo" className="button button-primary">Explorar catálogo <ArrowRight size={17}/></Link><Link href="/bibliotecas" className="button button-ghost">Encuentra tu biblioteca</Link></div><div className="hero-note"><span className="note-line"/> Historias que conectan personas y lugares</div></div><div className="hero-visual"><Image src="/images/hero-library.svg" alt="Ilustración de una biblioteca BookVerse" fill priority sizes="(max-width: 900px) 100vw, 55vw"/></div></div></section>
    <section className="stats-band"><div className="container stats-grid">{numbers.map(({ value, label, icon: Icon }) => <div className="stat-item" key={label}><Icon size={20}/><strong>{value.toLocaleString("es-ES")}</strong><span>{label}</span></div>)}</div></section>
    <section className="section container"><div className="section-heading"><div><span className="eyebrow">SELECCIÓN BOOKVERSE</span><h2>Lecturas que dejan huella</h2><p>Una pequeña selección para inspirar tu siguiente viaje literario.</p></div><Link href="/catalogo" className="text-link">Ver todo el catálogo <ArrowRight size={16}/></Link></div>
      {featured.length ? <div className="book-grid">{featured.map((book) => <BookCard key={book.id} book={book}/>)}</div> : <div className="empty-card"><BookOpen size={28}/><h3>Pronto habrá nuevas lecturas</h3><p>Cuando se añadan libros destacados aparecerán aquí.</p></div>}
    </section>
    <section className="discover-band"><div className="container discover-grid"><div><span className="eyebrow">MÁS CERCA DE LO QUE PIENSAS</span><h2>Tu biblioteca.<br/><em>Tu comunidad.</em></h2><p>BookVerse conecta distintas bibliotecas para que puedas descubrir dónde encontrar cada historia.</p><Link href="/bibliotecas" className="button button-light">Explorar bibliotecas <ArrowRight size={16}/></Link></div><div className="branch-list">{libraries.map((library) => <Link href={`/bibliotecas/${library.slug}`} className="branch-item" key={library.id}><span className="branch-icon"><MapPin size={19}/></span><span><strong>{library.nombre}</strong><small>{library.localidad} · {library._count.ejemplares} ejemplares</small></span><ArrowRight size={18}/></Link>)}</div></div></section>
    <section className="section container join-section"><div><span className="eyebrow">EMPIEZA A EXPLORAR</span><h2>Las mejores historias<br/>no tienen fronteras.</h2></div><Link href="/catalogo" className="round-link">Descubrir libros <ArrowRight size={19}/></Link></section>
  </>;
}
