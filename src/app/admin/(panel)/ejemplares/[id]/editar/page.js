import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { updateEjemplar } from "@/lib/actions/crud";
import { EjemplarForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function EditCopyPage({ params, searchParams }) {
  const { id } = await params;
  const [item, libraries, books, query] = await Promise.all([prisma.ejemplar.findUnique({ where: { id: Number(id) } }), prisma.biblioteca.findMany({ orderBy: { nombre: "asc" } }), prisma.libro.findMany({ orderBy: { titulo: "asc" } }), searchParams]);
  if (!item) notFound();
  return <><Link href="/admin/ejemplares" className="admin-back"><ArrowLeft size={16}/> Volver a ejemplares</Link><div className="admin-form-heading"><span className="eyebrow">INVENTARIO / EDICIÓN</span><h1>Editar ejemplar</h1><p>Modifica la ubicación, estado o asignación del ejemplar.</p></div><Notice error={query?.error}/><div className="admin-panel-card form-card"><EjemplarForm action={updateEjemplar} item={item} libraries={libraries} books={books}/></div></>;
}
