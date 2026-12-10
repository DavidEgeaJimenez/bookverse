import Link from "next/link";
import { Edit, Trash2, UserRound } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteAutor } from "@/lib/actions/crud";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function AdminAuthorsPage({ searchParams }) {
  const params = await searchParams;
  const authors = await prisma.autor.findMany({ orderBy: [{ apellidos: "asc" }, { nombre: "asc" }], include: { _count: { select: { libros: true } } } });
  return <><AdminPageHeader title="Autores" description="Gestiona los perfiles de escritores y sus biografías." actionHref="/admin/autores/nuevo" actionLabel="Nuevo autor"/><Notice error={params?.error}/><div className="admin-panel-card"><div className="table-wrap"><table className="admin-table"><thead><tr><th>Autor</th><th>Nacionalidad</th><th>Libros relacionados</th><th>Acciones</th></tr></thead><tbody>{authors.map((author) => <tr key={author.id}><td><div className="table-title-cell"><span className="table-thumb"><UserRound size={16}/></span><strong>{author.nombre} {author.apellidos}</strong></div></td><td>{author.nacionalidad || "—"}</td><td>{author._count.libros}</td><td><div className="table-actions"><Link href={`/admin/autores/${author.id}/editar`} aria-label="Editar autor"><Edit size={16}/></Link><form action={deleteAutor}><input type="hidden" name="id" value={author.id}/><button type="submit" title="Eliminar autor"><Trash2 size={16}/></button></form></div></td></tr>)}</tbody></table></div>{!authors.length && <div className="empty-admin">Todavía no hay autores. <Link href="/admin/autores/nuevo">Añade el primero.</Link></div>}</div></>;
}
