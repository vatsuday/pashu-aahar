import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Poppins } from "next/font/google";
import { AppProviders } from "@/providers/AppProviders";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { brandColors } from "@/lib/brand";
import en from "@/locales/en.json";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: en.meta.siteTitle,
    template: "%s | Dhruv Pashu Aahar",
  },
  description: en.meta.siteDescription,
  applicationName: "Dhruv Pashu Aahar",
  // Demo for client review — must not be indexed until approval.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    siteName: "Dhruv Pashu Aahar",
    title: en.meta.siteTitle,
    description: en.meta.siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: brandColors.forest,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <AppProviders>
          <SkipLink />
          <TopBar />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
