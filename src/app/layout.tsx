import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const siteUrl = "https://iamaryansaini.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aryan Saini — Full-Stack & AI Engineer",
    template: "%s | Aryan Saini",
  },
  description:
    "Aryan Saini — full-stack & AI engineer, co-founder of BaalKavach. Builds React, React Native and FastAPI products and RAG systems. Open to jobs and internships.",
  keywords: [
    "Aryan Saini",
    "Full Stack Developer",
    "AI Engineer",
    "RAG",
    "FastAPI",
    "React",
    "BaalKavach",
    "Portfolio",
    "B.Tech CSE",
  ],
  authors: [{ name: PERSONAL.name, url: siteUrl }],
  creator: PERSONAL.name,
  openGraph: {
    title: "Aryan Saini — Full-Stack & AI Engineer",
    description:
      "Full-stack & AI engineer, co-founder of BaalKavach. Open to jobs and internships.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Aryan Saini Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Saini — Full-Stack & AI Engineer",
    description:
      "Full-stack & AI engineer, co-founder of BaalKavach. Open to jobs and internships.",
    creator: "@aryan8773",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: siteUrl },
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL.name,
  url: siteUrl,
  email: PERSONAL.email,
  jobTitle: PERSONAL.title,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PERSONAL.university,
  },
  sameAs: [
    SOCIAL_LINKS.github.url,
    SOCIAL_LINKS.linkedin.url,
    SOCIAL_LINKS.leetcode.url,
    SOCIAL_LINKS.gfg.url,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Runs before first paint and before React hydrates:
            1. applies a saved light theme, so there is no dark flash;
            2. strips markup the host injects into the page (Netlify adds an HTML comment
               to <head> and its HUD script after </html>). React did not render those
               nodes, so leaving them makes it report a hydration mismatch. Nodes already
               parsed are removed now; later ones as the parser adds them, until the
               document has loaded. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.replace('dark','light')}}catch(e){}" +
              "try{var isHost=function(n){return(n.nodeType===8&&n.parentNode===document.head)||(n.nodeName==='SCRIPT'&&/\\/\\.netlify\\/scripts\\//.test(n.getAttribute('src')||''))};" +
              "Array.prototype.slice.call(document.head.childNodes).forEach(function(n){if(isHost(n))n.remove()});" +
              "var o=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(isHost(n))n.remove()})})});" +
              "o.observe(document.documentElement,{childList:true,subtree:true});" +
              "document.addEventListener('DOMContentLoaded',function(){o.disconnect()})}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100001] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
