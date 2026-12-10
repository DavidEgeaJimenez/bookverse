import Link from "next/link";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import { prisma } from "@/lib/prisma";
import BookCard from "@/components/site/BookCard";

export const dynamic = "force-dynamic";

export default async function CatalogPage({ searchParams }) {
  const params = await searchParams;
  const q = String(params?.q || "").trim();
  const genero = String(params?.genero || "").trim();
  const disponible = params?.disponible === "1";
  const where = {
    ...(genero ? { genero } : {}),
    ...(disponible ? { ejemplares: { some: { estado: "DISPONIBLE" } } } : {}),
    ...(q ? {
      OR: [
        { titulo: { contains: q, mode: "insensitive" } },
        { autores: { some: { autor: { OR: [
          { nombre: { contains: q, mode: "insensitive" } },
          { apellidos: { contains: q, mode: "insensitive" } }
        ] } } } }
      ]
    } : {})
  };
  const [books, genres, total] = await Promise.all([
    prisma.libro.findMany({ where, orderBy: { titulo: "asc" }, include: { autores: { include: { autor: true } }, ejemplares: { where: { estado: "DISPONIBLE" }, select: { id: true } } } }),
    prisma.libro.findMany({ distinct: ["genero"], select: { genero: true }, orderBy: { genero: "asc" } }),
    prisma.libro.count({ where })
  ]);
  return <div className="page-shell"><section className="page-intro container"><span className="eyebrow">EL CATÁLOGO BOOKVERSE</span><h1>Encuentra tu <em>próxima historia.</em></h1><p>Explora nuestro catálogo compartido y descubre en qué biblioteca está disponible cada ejemplar.</p></section>
    <section className="container catalog-layout"><aside className="filter-panel"><div className="filter-title"><SlidersHorizontal size={18}/> <strong>Filtrar catálogo</strong></div><form action="/catalogo" className="filter-form"><label className="field"><span>Buscar por título o autor</span><div className="search-input"><Search size={17}/><input name="q" defaultValue={q} placeholder="¿Qué te apetece leer?"/></div></label><label className="field"><span>Género</span><select name="genero" defaultValue={genero}><option value="">Todos los géneros</option>{genres.map((item) => <option key={item.genero}>{item.genero}</option>)}</select></label><label className="checkbox-field"><input name="disponible" type="checkbox" value="1" defaultChecked={disponible}/> Solo disponibles</label><button className="button button-primary" type="submit">Aplicar filtros</button><Link href="/catalogo" className="clear-filter">Limpiar filtros</Link></form></aside>
      <div className="catalog-results"><div className="results-heading"><span><strong>{total}</strong> {total === 1 ? "libro encontrado" : "libros encontrados"}</span><span>Catálogo compartido</span></div>{books.length ? <div className="book-grid">{books.map((book) => <div key={book.id} className="catalog-book"><BookCard book={book}/><span className={`availability ${book.ejemplares.length ? "is-available" : "is-unavailable"}`}>{book.ejemplares.length ? `${book.ejemplares.length} disponibles` : "Sin ejemplares disponibles"}</span></div>)}</div> : <div className="empty-card"><BookOpen size={30}/><h3>No encontramos ese libro</h3><p>Prueba con otro título, autor o filtro.</p><Link href="/catalogo" className="text-link">Ver todo el catálogo</Link></div>}</div>
    </section></div>;
}
