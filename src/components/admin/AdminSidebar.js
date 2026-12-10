import Link from "next/link";
import { BookOpen, LayoutDashboard, LibraryBig, Users, BookCopy, LogOut, ExternalLink } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/auth";

const links = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/libros", label: "Libros", icon: BookOpen },
  { href: "/admin/autores", label: "Autores", icon: Users },
  { href: "/admin/bibliotecas", label: "Bibliotecas", icon: LibraryBig },
  { href: "/admin/ejemplares", label: "Ejemplares", icon: BookCopy }
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <Link href="/" className="brand admin-brand"><span className="brand-mark"><BookOpen size={22}/></span><span>book<span>verse</span><small>ADMINISTRACIÓN</small></span></Link>
      <div className="sidebar-label">GESTIÓN</div>
      <nav className="sidebar-nav">
        {links.map(({ href, label, icon: Icon }) => <Link href={href} key={href}><Icon size={18}/>{label}</Link>)}
      </nav>
      <div className="sidebar-bottom">
        <Link href="/" target="_blank"><ExternalLink size={16}/> Ver web pública</Link>
        <form action={logoutAdmin}><button type="submit"><LogOut size={16}/> Cerrar sesión</button></form>
      </div>
    </aside>
  );
}
