import Link from "next/link";
import { Plus } from "lucide-react";

export default function AdminPageHeader({ title, description, actionHref, actionLabel = "Añadir" }) {
  return <div className="admin-page-header"><div><span className="eyebrow">BOOKVERSE · PANEL DE CONTROL</span><h1>{title}</h1><p>{description}</p></div>{actionHref && <Link className="button button-primary" href={actionHref}><Plus size={17}/>{actionLabel}</Link>}</div>;
}
