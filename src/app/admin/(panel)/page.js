import Link from "next/link";
import { BookOpen, LibraryBig, Users, BookCopy, ArrowUpRight, CircleCheck, CircleAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [books, authors, libraries, copies, available, borrowed, recentBooks, recentCopies] = await Promise.all([
    prisma.libro.count(), prisma.autor.count(), prisma.biblioteca.count(), prisma.ejemplar.count(),
    prisma.ejemplar.count({ where: { estado: "DISPONIBLE" } }), prisma.ejemplar.count({ where: { estado: "PRESTADO" } }),
    prisma.libro.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { autores: { include: { autor: true } } } }),
    prisma.ejemplar.findMany({ take: 5, orderBy: { fechaAlta: "desc" }, include: { libro: true, biblioteca: true } })
  ]);
  const cards = [
    { label: "Libros en catálogo", value: books, icon: BookOpen, href: "/admin/libros" },
    { label: "Autores", value: authors, icon: Users, href: "/admin/autores" },
    { label: "Bibliotecas", value: libraries, icon: LibraryBig, href: "/admin/bibliotecas" },
    { label: "Ejemplares", value: copies, icon: BookCopy, href: "/admin/ejemplares" }
  ];
  return <><AdminPageHeader title="Resumen general" description="Una visión rápida de la actividad de la red BookVerse." actionHref="/admin/libros/nuevo" actionLabel="Añadir libro"/><div className="dashboard-stats">{cards.map(({ label, value, icon: Icon, href }) => <Link className="dashboard-stat-card" href={href} key={label}><span className="dashboard-icon"><Icon size={20}/></span><strong>{value}</strong><span>{label}</span><ArrowUpRight size={17} className="dashboard-stat-arrow"/></Link>)}</div><div className="dashboard-columns"><section className="admin-panel-card"><div className="panel-card-heading"><div><span className="eyebrow">CATÁLOGO</span><h2>Últimos libros añadidos</h2></div><Link href="/admin/libros">Ver todos <ArrowUpRight size={15}/></Link></div>{recentBooks.length ? <div className="compact-list">{recentBooks.map((book) => <div className="compact-row" key={book.id}><span className="compact-avatar"><BookOpen size={17}/></span><span className="compact-info"><strong>{book.titulo}</strong><small>{book.autores.map((x) => `${x.autor.nombre} ${x.autor.apellidos}`).join(", ")}</small></span><span className="compact-meta">{book.genero}</span></div>)}</div> : <p className="muted-copy">Aún no hay libros registrados.</p>}</section><section className="admin-panel-card"><div className="panel-card-heading"><div><span className="eyebrow">INVENTARIO</span><h2>Estado de los ejemplares</h2></div><Link href="/admin/ejemplares">Gestionar <ArrowUpRight size={15}/></Link></div><div className="inventory-summary"><div><span className="inventory-icon available"><CircleCheck size={18}/></span><span><strong>{available}</strong><small>Disponibles</small></span></div><div><span className="inventory-icon borrowed"><CircleAlert size={18}/></span><span><strong>{borrowed}</strong><small>Prestados</small></span></div><div><span className="inventory-icon all"><BookCopy size={18}/></span><span><strong>{copies - available - borrowed}</strong><small>Reservados o de baja</small></span></div></div><div className="inventory-bar"><span style={{ width: `${copies ? (available / copies) * 100 : 0}%` }}/></div><p className="inventory-caption">{copies ? Math.round((available / copies) * 100) : 0}% de los ejemplares están disponibles.</p></section></div><section className="admin-panel-card recent-copies"><div className="panel-card-heading"><div><span className="eyebrow">MOVIMIENTOS</span><h2>Últimos ejemplares incorporados</h2></div></div>{recentCopies.length ? <div className="table-wrap"><table className="admin-table"><thead><tr><th>Código</th><th>Libro</th><th>Biblioteca</th><th>Estado</th></tr></thead><tbody>{recentCopies.map((copy) => <tr key={copy.id}><td><strong>{copy.codigo}</strong></td><td>{copy.libro.titulo}</td><td>{copy.biblioteca.nombre}</td><td><span className={`status-pill status-${copy.estado.toLowerCase()}`}>{copy.estado}</span></td></tr>)}</tbody></table></div> : <p className="muted-copy">Todavía no hay ejemplares.</p>}</section></>;
}
