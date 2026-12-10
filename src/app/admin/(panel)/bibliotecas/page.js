import Link from "next/link";
import { Edit, Trash2, LibraryBig } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteBiblioteca } from "@/lib/actions/crud";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function AdminLibrariesPage({ searchParams }) {
  const params = await searchParams;
  const libraries = await prisma.biblioteca.findMany({ orderBy: [{ localidad: "asc" }, { nombre: "asc" }], include: { _count: { select: { ejemplares: true } } } });
  return <><AdminPageHeader title="Bibliotecas" description="Administra las sucursales y sus datos de contacto." actionHref="/admin/bibliotecas/nuevo" actionLabel="Nueva biblioteca"/><Notice error={params?.error}/><div className="admin-panel-card"><div className="table-wrap"><table className="admin-table"><thead><tr><th>Biblioteca</th><th>Localidad</th><th>Dirección</th><th>Ejemplares</th><th>Acciones</th></tr></thead><tbody>{libraries.map((library) => <tr key={library.id}><td><div className="table-title-cell"><span className="table-thumb"><LibraryBig size={16}/></span><strong>{library.nombre}</strong></div></td><td>{library.localidad}</td><td>{library.direccion}</td><td>{library._count.ejemplares}</td><td><div className="table-actions"><Link href={`/admin/bibliotecas/${library.id}/editar`} aria-label="Editar biblioteca"><Edit size={16}/></Link><form action={deleteBiblioteca}><input type="hidden" name="id" value={library.id}/><button type="submit" title="Eliminar biblioteca" disabled={library._count.ejemplares > 0}><Trash2 size={16}/></button></form></div></td></tr>)}</tbody></table></div>{!libraries.length && <div className="empty-admin">Todavía no hay bibliotecas. <Link href="/admin/bibliotecas/nuevo">Añade la primera.</Link></div>}<p className="table-footnote">Las sucursales con ejemplares asociados no se pueden eliminar.</p></div></>;
}
