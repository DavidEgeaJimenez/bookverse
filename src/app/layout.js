import "./globals.css";

export const metadata = {
  title: { default: "BookVerse | Una red de bibliotecas", template: "%s | BookVerse" },
  description: "Descubre libros, autores y bibliotecas de la red BookVerse. Tu próxima historia está más cerca de lo que imaginas.",
  applicationName: "BookVerse",
  icons: { icon: "/favicon.svg", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "BookVerse", statusBarStyle: "default" }
};

export default function RootLayout({ children }) {
  return <html lang="es"><body>{children}</body></html>;
}
