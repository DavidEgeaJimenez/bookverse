import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, LibraryBig } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function LibrariesPage() {
  const libraries = await prisma.biblioteca.findMany({ orderBy: [{ localidad: "asc" }, { nombre: "asc" }], include: { _count: { select: { ejemplares: true } } } });
  return <div className="page-shell"><section className="page-intro container"><span className="eyebrow">NUESTRA RED</span><h1>Un universo de bibliotecas.</h1><p>Cada sucursal tiene su personalidad. Todas comparten el mismo propósito: acercarte a nuevas historias.</p></section><section className="container library-grid-section">{libraries.length ? <div className="library-grid">{libraries.map((library) => <article className="library-card" key={library.id}><Link href={`/bibliotecas/${library.slug}`} className="library-image">{library.imagenUrl ? <Image src={library.imagenUrl} alt={library.nombre} fill sizes="(max-width: 700px) 90vw, 400px"/> : <Image src="/images/hero-library.svg" alt="Interior de biblioteca" fill sizes="(max-width: 700px) 90vw, 400px"/>}</Link><div className="library-card-copy"><span className="eyebrow"><MapPin size={13}/>{library.localidad}</span><h2><Link href={`/bibliotecas/${library.slug}`}>{library.nombre}</Link></h2><p>{library.descripcion}</p><div className="library-card-bottom"><span>{library._count.ejemplares} ejemplares</span><Link href={`/bibliotecas/${library.slug}`} aria-label={`Ver ${library.nombre}`}><ArrowUpRight size={19}/></Link></div></div></article>)}</div> : <div className="empty-card"><LibraryBig size={30}/><h3>Próximamente nuevas bibliotecas</h3><p>La red BookVerse está creciendo.</p></div>}</section></div>;
}
