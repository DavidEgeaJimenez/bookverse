import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { createLibro } from "@/lib/actions/crud";
import { LibroForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function NewBookPage({ searchParams }) {
  const params = await searchParams;
  const authors = await prisma.autor.findMany({ orderBy: [{ apellidos: "asc" }, { nombre: "asc" }] });
  return <><Link href="/admin/libros" className="admin-back"><ArrowLeft size={16}/> Volver a libros</Link><div className="admin-form-heading"><span className="eyebrow">CATÁLOGO / NUEVO REGISTRO</span><h1>Añadir libro</h1><p>Registra una obra y relaciónala con uno o varios autores.</p></div><Notice error={params?.error}/>{authors.length ? <div className="admin-panel-card form-card"><LibroForm action={createLibro} authors={authors}/></div> : <div className="notice notice-error">Primero debes <Link href="/admin/autores/nuevo">crear al menos un autor</Link> para poder asociarlo al libro.</div>}</>;
}
