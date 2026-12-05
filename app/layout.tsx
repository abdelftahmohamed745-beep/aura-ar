import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Intro } from "@/components/intro";
import { CursorDot } from "@/components/cursor-dot";

const display = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "مكوّنات — مكتبة تصميمات عربية", template: "%s — مكوّنات" },
  description:
    "مكتبة مكوّنات عربية للمبرمجين: معاينة شغالة، كود، وبرومبت عربي جاهز لكل مكوّن.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0b09" },
  ],
};

const themeScript = `
(function(){try{var s=localStorage.getItem('mokawwanat-theme');var d=s?s==='dark':false;document.documentElement.classList.toggle('dark',d);}catch(e){}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <ThemeProvider>
          <Intro />
          <CursorDot />
          <SiteHeader />
          <main className="relative">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
