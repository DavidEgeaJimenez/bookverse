import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, UserRound } from "lucide-react";
import { prisma } from "@/lib/prisma";
import BookCard from "@/components/site/BookCard";

export const dynamic = "force-dynamic";

export default async function AuthorDetailPage({ params }) {
  const { id } = await params;
  const authorId = Number(id);
  if (!Number.isInteger(authorId)) notFound();
  const author = await prisma.autor.findUnique({
    where: { id: authorId },
    include: {
      libros: {
        include: { libro: { include: { autores: { include: { autor: true } } } } },
        orderBy: { libro: { titulo: "asc" } }
      }
    }
  });
  if (!author) notFound();
  const books = author.libros.map((entry) => entry.libro);
  return <div className="page-shell"><div className="container"><Link href="/autores" className="back-link"><ArrowLeft size={16}/> Volver a autores</Link><section className="author-profile"><div className="author-profile-photo">{author.fotoUrl ? <Image src={author.fotoUrl} alt={`${author.nombre} ${author.apellidos}`} fill priority sizes="250px"/> : <span><UserRound size={80}/></span>}</div><div><span className="eyebrow">AUTOR BOOKVERSE</span><h1>{author.nombre} <em>{author.apellidos}</em></h1><p className="author-nationality">{author.nacionalidad || ""}</p><p>{author.biografia || "Todavía no hay una biografía disponible para este autor."}</p><span className="availability is-available">{books.length} {books.length === 1 ? "libro" : "libros"} en el catálogo</span></div></section><section className="section"><div className="section-heading"><div><span className="eyebrow">SU BIBLIOGRAFÍA</span><h2>Libros de {author.nombre}</h2></div></div>{books.length ? <div className="book-grid">{books.map((book) => <BookCard key={book.id} book={book}/>)}</div> : <p>Este autor todavía no tiene libros asociados.</p>}</section></div></div>;
}
