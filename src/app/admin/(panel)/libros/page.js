import Link from "next/link";
import { Edit, Trash2, Image as ImageIcon } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteLibro } from "@/lib/actions/crud";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";

export default async function AdminBooksPage({ searchParams }) {
  const params = await searchParams;
  const books = await prisma.libro.findMany({ orderBy: { createdAt: "desc" }, include: { autores: { include: { autor: true } }, _count: { select: { ejemplares: true } } } });
  return <><AdminPageHeader title="Libros" description="Administra las obras del catálogo compartido." actionHref="/admin/libros/nuevo" actionLabel="Nuevo libro"/><Notice error={params?.error}/><div className="admin-panel-card"><div className="table-wrap"><table className="admin-table"><thead><tr><th>Libro</th><th>ISBN</th><th>Autoría</th><th>Ejemplares</th><th>Destacado</th><th>Acciones</th></tr></thead><tbody>{books.map((book) => <tr key={book.id}><td><div className="table-title-cell"><span className="table-thumb"><ImageIcon size={16}/></span><strong>{book.titulo}</strong></div></td><td>{book.isbn}</td><td>{book.autores.map((x) => `${x.autor.nombre} ${x.autor.apellidos}`).join(", ")}</td><td>{book._count.ejemplares}</td><td>{book.destacado ? <span className="status-pill status-disponible">Sí</span> : "No"}</td><td><div className="table-actions"><Link href={`/admin/libros/${book.id}/editar`} aria-label="Editar libro"><Edit size={16}/></Link><form action={deleteLibro}><input type="hidden" name="id" value={book.id}/><button type="submit" title="Eliminar libro" disabled={book._count.ejemplares > 0}><Trash2 size={16}/></button></form></div></td></tr>)}</tbody></table></div>{!books.length && <div className="empty-admin">Todavía no hay libros. <Link href="/admin/libros/nuevo">Añade el primero.</Link></div>}<p className="table-footnote">Los libros que tengan ejemplares físicos asociados no se pueden eliminar hasta retirar esos ejemplares.</p></div></>;
}
