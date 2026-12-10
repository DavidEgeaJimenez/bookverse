import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default function BookCard({ book }) {
  const authors = book.autores?.map((item) => item.autor ? `${item.autor.nombre} ${item.autor.apellidos}` : `${item.nombre} ${item.apellidos}`).join(", ") || "Autoría por confirmar";
  return (
    <article className="book-card">
      <Link href={`/catalogo/${book.slug}`} className="book-cover-wrap">
        <Image src={book.portadaUrl || "/images/book-placeholder.svg"} alt={`Portada de ${book.titulo}`} fill sizes="(max-width: 700px) 45vw, 220px" className="book-cover" />
        {book.destacado && <span className="cover-tag">Destacado</span>}
      </Link>
      <div className="book-card-copy">
        <span className="eyebrow">{book.genero}</span>
        <h3><Link href={`/catalogo/${book.slug}`}>{book.titulo}</Link></h3>
        <p>{authors}</p>
        <Link href={`/catalogo/${book.slug}`} className="text-link">Ver libro <ArrowUpRight size={15}/></Link>
      </div>
    </article>
  );
}
