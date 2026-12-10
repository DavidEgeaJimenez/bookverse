import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { updateAutor } from "@/lib/actions/crud";
import { AutorForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function EditAuthorPage({ params, searchParams }) {
  const { id } = await params;
  const [author, query] = await Promise.all([prisma.autor.findUnique({ where: { id: Number(id) } }), searchParams]);
  if (!author) notFound();
  return <><Link href="/admin/autores" className="admin-back"><ArrowLeft size={16}/> Volver a autores</Link><div className="admin-form-heading"><span className="eyebrow">AUTORES / EDICIÓN</span><h1>Editar autor</h1><p>Actualiza la información del perfil.</p></div><Notice error={query?.error}/><div className="admin-panel-card form-card"><AutorForm action={updateAutor} item={author}/></div></>;
}
