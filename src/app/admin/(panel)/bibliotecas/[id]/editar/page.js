import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { updateBiblioteca } from "@/lib/actions/crud";
import { BibliotecaForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function EditLibraryPage({ params, searchParams }) {
  const { id } = await params;
  const [library, query] = await Promise.all([prisma.biblioteca.findUnique({ where: { id: Number(id) } }), searchParams]);
  if (!library) notFound();
  return <><Link href="/admin/bibliotecas" className="admin-back"><ArrowLeft size={16}/> Volver a bibliotecas</Link><div className="admin-form-heading"><span className="eyebrow">BIBLIOTECAS / EDICIÓN</span><h1>Editar biblioteca</h1><p>Actualiza los datos de esta sucursal.</p></div><Notice error={query?.error}/><div className="admin-panel-card form-card"><BibliotecaForm action={updateBiblioteca} item={library}/></div></>;
}
