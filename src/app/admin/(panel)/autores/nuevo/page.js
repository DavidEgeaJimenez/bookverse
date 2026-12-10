import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createAutor } from "@/lib/actions/crud";
import { AutorForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export default async function NewAuthorPage({ searchParams }) {
  const params = await searchParams;
  return <><Link href="/admin/autores" className="admin-back"><ArrowLeft size={16}/> Volver a autores</Link><div className="admin-form-heading"><span className="eyebrow">AUTORES / NUEVO REGISTRO</span><h1>Añadir autor</h1><p>Completa el perfil del autor y, opcionalmente, añade una fotografía.</p></div><Notice error={params?.error}/><div className="admin-panel-card form-card"><AutorForm action={createAutor}/></div></>;
}
