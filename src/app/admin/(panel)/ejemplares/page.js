import Link from "next/link";
import { Edit, Trash2, BookCopy } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteEjemplar } from "@/lib/actions/crud";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function AdminCopiesPage({ searchParams }) {
  const params = await searchParams;
  const copies = await prisma.ejemplar.findMany({ orderBy: { fechaAlta: "desc" }, include: { libro: true, biblioteca: true } });
  return <><AdminPageHeader title="Ejemplares" description="Controla las copias físicas, su biblioteca y su estado." actionHref="/admin/ejemplares/nuevo" actionLabel="Nuevo ejemplar"/><Notice error={params?.error}/><div className="admin-panel-card"><div className="table-wrap"><table className="admin-table"><thead><tr><th>Código</th><th>Libro</th><th>Biblioteca</th><th>Ubicación</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>{copies.map((copy) => <tr key={copy.id}><td><strong>{copy.codigo}</strong></td><td>{copy.libro.titulo}</td><td>{copy.biblioteca.nombre}</td><td>{copy.ubicacion || "—"}</td><td><span className={`status-pill status-${copy.estado.toLowerCase()}`}>{({ DISPONIBLE: "Disponible", PRESTADO: "Prestado", RESERVADO: "Reservado", BAJA: "De baja" })[copy.estado]}</span></td><td><div className="table-actions"><Link href={`/admin/ejemplares/${copy.id}/editar`} aria-label="Editar ejemplar"><Edit size={16}/></Link><form action={deleteEjemplar}><input type="hidden" name="id" value={copy.id}/><button type="submit" title="Eliminar ejemplar"><Trash2 size={16}/></button></form></div></td></tr>)}</tbody></table></div>{!copies.length && <div className="empty-admin"><BookCopy size={22}/> Todavía no hay ejemplares. <Link href="/admin/ejemplares/nuevo">Añade el primero.</Link></div>}</div></>;
}
