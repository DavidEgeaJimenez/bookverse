import AdminSidebar from "@/components/admin/AdminSidebar";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Administración" };

export default async function AdminLayout({ children }) {
  await requireAdmin();
  return <div className="admin-shell"><AdminSidebar/><div className="admin-main"><header className="admin-topbar"><div><span className="admin-topbar-kicker">BOOKVERSE / CONTROL</span><strong>Panel de administración</strong></div><span className="admin-user"><i/> Sesión de administrador</span></header><main className="admin-content">{children}</main></div></div>;
}
