import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "M. Anus Ahmed — AI Automation & App Builder",
  description:
    "Portfolio of M. Anus Ahmed, Karachi: AI automation, web apps, data & Excel operations and customer support.",
  openGraph: {
    title: "M. Anus Ahmed — AI Automation & App Builder",
    description: "AI systems, automation pipelines and web apps built on free-tier cloud and modest hardware.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0F19" },
    { media: "(prefers-color-scheme: light)", color: "#F6F7FB" },
  ],
};

// Runs before paint so the saved theme and language apply without a flash.
const boot = `(function(){try{var t=localStorage.getItem('theme')||'dark';var l=localStorage.getItem('lang')||'en';var d=document.documentElement;d.setAttribute('data-theme',t);d.lang=l;d.dir=l==='ur'?'rtl':'ltr';}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable} ${urdu.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
