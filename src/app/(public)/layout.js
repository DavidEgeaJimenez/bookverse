import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import InstallPwa from "@/components/site/InstallPwa";
import { Toaster } from "sonner";

export default function PublicLayout({ children }) {
  return <><InstallPwa/><SiteHeader/><main>{children}</main><SiteFooter/><Toaster position="top-right" richColors/></>;
}
