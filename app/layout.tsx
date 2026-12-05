import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Grain } from "@/components/backgrounds";

const display = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "مكوّنات — مكتبة تصميمات عربية للمبرمجين",
    template: "%s | مكوّنات",
  },
  description:
    "مكتبة مكوّنات عربية جاهزة: أزرار، كروت، هيرو، أنيميشن. شوف المكوّن شغال، خد الكود أو البرومبت وانسخه في مشروعك.",
  keywords: ["مكونات عربية", "RTL", "Tailwind", "React", "أنيميشن", "مكتبة تصميم"],
  openGraph: {
    title: "مكوّنات — مكتبة تصميمات عربية",
    description: "مكوّنات عربية جاهزة بكود وبرومبت. انسخ، لصق، خلص.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06060b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f6fb" },
  ],
};

const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('mokawwanat-theme');
    var dark = stored ? stored === 'dark' : true;
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <ThemeProvider>
          <SmoothScroll />
          <ScrollProgress />
          <Grain />
          <SiteHeader />
          <main className="relative z-10">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
