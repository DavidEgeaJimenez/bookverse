import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { updateLibro } from "@/lib/actions/crud";
import { LibroForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function EditBookPage({ params, searchParams }) {
  const { id } = await params;
  const [book, authors, query] = await Promise.all([prisma.libro.findUnique({ where: { id: Number(id) }, include: { autores: true } }), prisma.autor.findMany({ orderBy: [{ apellidos: "asc" }, { nombre: "asc" }] }), searchParams]);
  if (!book) notFound();
  return <><Link href="/admin/libros" className="admin-back"><ArrowLeft size={16}/> Volver a libros</Link><div className="admin-form-heading"><span className="eyebrow">CATÁLOGO / EDICIÓN</span><h1>Editar libro</h1><p>Actualiza los datos, los autores relacionados o la portada.</p></div><Notice error={query?.error}/><div className="admin-panel-card form-card"><LibroForm action={updateLibro} item={book} authors={authors}/></div></>;
}
