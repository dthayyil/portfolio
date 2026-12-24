import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { site } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Deepak T (Deepak Thayyil) — Senior Principal Software Engineer | Cloud Architect`,
    template: `%s · Deepak T (Deepak Thayyil)`,
  },
  description:
    "Deepak T (Deepak Thayyil) — Senior Principal Software Engineer & Cloud Architect in Bengaluru. AI-DLC, GitHub Copilot enablement, Platform Engineering, AWS, Azure, Kubernetes and agentic workflows.",
  keywords: [...site.keywords],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    url: `${site.url}/`,
    siteName: `Deepak T (Deepak Thayyil) — AI-Native Engineering`,
    title: `Deepak T (Deepak Thayyil) — Senior Principal Software Engineer | Cloud Architect`,
    description:
      "Building the future of AI-native engineering: Platform Engineering, AI-DLC, GitHub Copilot enablement, Cloud-Native Architecture and DevOps governance.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@deepakthayyil",
    creator: "@deepakthayyil",
    title: `Deepak T (Deepak Thayyil) — Senior Principal Software Engineer | Cloud Architect`,
    description:
      "AI-Native Engineering Leader — Platform Engineering, AI-DLC, GitHub Copilot, Cloud-Native Architecture.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/deepak-profile.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e17" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      alternateName: site.name,
      jobTitle: site.role,
      url: `${site.url}/`,
      image: `${site.url}/deepak-profile.webp`,
      email: site.email,
      sameAs: [site.socials.linkedin, site.socials.github],
      worksFor: {
        "@type": site.worksFor.type,
        name: site.worksFor.name,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressCountry: "IN",
      },
      knowsAbout: site.keywords,
      description:
        "Deepak T (Deepak Thayyil) is a Senior Principal Software Engineer and Cloud Architect specialising in AI-DLC, Platform Engineering, GitHub Copilot Enablement and Cloud-Native Architecture.",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: `${site.name} (${site.fullName})`,
      alternateName: [site.fullName, site.name],
      publisher: { "@id": `${site.url}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        {GA_TRACKING_ID ? <GoogleAnalytics gaId={GA_TRACKING_ID} /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
