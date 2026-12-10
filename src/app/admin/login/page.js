import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, ShieldCheck } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { loginAdmin } from "@/lib/actions/auth";

export const metadata = { title: "Acceso de administración" };

export default async function AdminLoginPage({ searchParams }) {
  const session = await getAdminSession();
  if (session) redirect("/admin");
  const params = await searchParams;
  return <main className="login-page"><div className="login-card"><Link href="/" className="brand login-brand"><span className="brand-mark"><BookOpen size={23}/></span><span>book<span>verse</span><small>PANEL DE ADMINISTRACIÓN</small></span></Link><div className="login-heading"><span className="login-shield"><ShieldCheck size={23}/></span><span className="eyebrow">ÁREA PRIVADA</span><h1>Bienvenido de nuevo.</h1><p>Accede para gestionar el catálogo y las sucursales de BookVerse.</p></div>{params?.error && <div className="notice notice-error">Correo o contraseña incorrectos.</div>}<form action={loginAdmin} className="login-form"><label className="field"><span>Correo electrónico</span><input type="email" name="email" placeholder="admin@bookverse.es" required autoComplete="username"/></label><label className="field"><span>Contraseña</span><input type="password" name="password" required autoComplete="current-password"/></label><button className="button button-primary" type="submit">Iniciar sesión</button></form><Link href="/" className="login-back">← Volver a BookVerse</Link></div><p className="login-footnote">BookVerse · Gestión privada de la red de bibliotecas</p></main>;
}
