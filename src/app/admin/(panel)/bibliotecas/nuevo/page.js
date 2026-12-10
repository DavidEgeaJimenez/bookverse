import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createBiblioteca } from "@/lib/actions/crud";
import { BibliotecaForm } from "@/components/admin/Forms";
import Notice from "@/components/admin/Notice";

export default async function NewLibraryPage({ searchParams }) {
  const params = await searchParams;
  return <><Link href="/admin/bibliotecas" className="admin-back"><ArrowLeft size={16}/> Volver a bibliotecas</Link><div className="admin-form-heading"><span className="eyebrow">BIBLIOTECAS / NUEVO REGISTRO</span><h1>Añadir biblioteca</h1><p>Registra una sucursal de la red BookVerse.</p></div><Notice error={params?.error}/><div className="admin-panel-card form-card"><BibliotecaForm action={createBiblioteca}/></div></>;
}
