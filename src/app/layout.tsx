import { Suspense } from "react";
import type { Metadata } from "next";
import { Concert_One, MuseoModerno } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

/** Brand wordmark — Google Fonts Concert One */
const logo = Concert_One({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: "400",
});

/**
 * Body / UI — Google Fonts MuseoModerno (Regular + Bold).
 * Exact “Moderna” (Latinotype) is commercial and not on Google Fonts;
 * MuseoModerno is the closest free Modern* family with the needed weights.
 */
const body = MuseoModerno({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "COT Learning",
    template: "%s · COT Learning",
  },
  description:
    "Escuela digital con catálogo de cursos, progreso persistente y diplomas verificables.",
};

const themeBoot = `(function(){try{var t=localStorage.getItem('cot-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      data-theme="dark"
      className={`${logo.variable} ${body.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Suspense
            fallback={
              <header className="site-header">
                <div className="site-header-inner" />
              </header>
            }
          >
            <SiteHeader />
          </Suspense>
          <main className="flex-1">{children}</main>
          <footer className="site-footer">
            COT Learning · MVP sin pagos (entitlement stub)
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
