import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { createEjemplar } from "@/lib/actions/crud";
import { EjemplarForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export const dynamic = "force-dynamic";
export default async function NewCopyPage({ searchParams }) {
  const params = await searchParams;
  const [libraries, books] = await Promise.all([prisma.biblioteca.findMany({ orderBy: { nombre: "asc" } }), prisma.libro.findMany({ orderBy: { titulo: "asc" } })]);
  return <><Link href="/admin/ejemplares" className="admin-back"><ArrowLeft size={16}/> Volver a ejemplares</Link><div className="admin-form-heading"><span className="eyebrow">INVENTARIO / NUEVO REGISTRO</span><h1>Añadir ejemplar</h1><p>Asigna una copia física a un libro y una biblioteca.</p></div><Notice error={params?.error}/>{libraries.length && books.length ? <div className="admin-panel-card form-card"><EjemplarForm action={createEjemplar} libraries={libraries} books={books}/></div> : <div className="notice notice-error">Primero debes crear al menos una biblioteca y un libro.</div>}</>;
}
