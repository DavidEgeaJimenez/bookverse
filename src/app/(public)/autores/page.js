import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AuthorsPage() {
  const authors = await prisma.autor.findMany({ orderBy: [{ apellidos: "asc" }, { nombre: "asc" }], include: { _count: { select: { libros: true } } } });
  return <div className="page-shell"><section className="page-intro container"><span className="eyebrow">LAS VOCES DETRÁS DE LAS HISTORIAS</span><h1>Conoce a nuestros <em>autores.</em></h1><p>Explora las personas que dan vida a los libros que forman parte de nuestra red.</p></section><section className="container authors-grid-section">{authors.length ? <div className="authors-grid">{authors.map((author) => <article className="author-card" key={author.id}><Link href={`/autores/${author.id}`} className="author-photo">{author.fotoUrl ? <Image src={author.fotoUrl} alt={`${author.nombre} ${author.apellidos}`} fill sizes="180px"/> : <span><UserRound size={52}/></span>}</Link><div><span className="eyebrow">{author.nacionalidad || "AUTOR BOOKVERSE"}</span><h2><Link href={`/autores/${author.id}`}>{author.nombre} {author.apellidos}</Link></h2><p>{author._count.libros} {author._count.libros === 1 ? "libro" : "libros"} en el catálogo</p><Link href={`/autores/${author.id}`} className="text-link">Ver autor <ArrowUpRight size={15}/></Link></div></article>)}</div> : <div className="empty-card"><UserRound size={30}/><h3>Aún no hay autores registrados</h3><p>Los autores aparecerán aquí cuando se incorporen al catálogo.</p></div>}</section></div>;
}
