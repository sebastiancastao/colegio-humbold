import "./globals.css";

export const metadata = {
  title: {
    default: "Arquitectura SEO | Colegio Alexander von Humboldt",
    template: "%s | Colegio Alexander von Humboldt",
  },
  description:
    "Propuesta de arquitectura SEO y user flows para el rediseño del sitio del Colegio Alexander von Humboldt.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
