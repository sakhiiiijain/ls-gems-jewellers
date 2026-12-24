import type { Metadata, Viewport } from "next";
import { Anek_Latin, Ibarra_Real_Nova, Tiro_Devanagari_Hindi } from "next/font/google";
import { Intro, introScript } from "@/components/Intro";
import { MotionRoot } from "@/components/motion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/shell/Footer";
import { Header } from "@/components/shell/Header";
import { site } from "@/data/site";
import "./globals.css";

const serif = Ibarra_Real_Nova({ variable: "--font-ibarra", subsets: ["latin"], weight: ["400", "500"] });
const sans = Anek_Latin({ variable: "--font-anek", subsets: ["latin"] });
const deva = Tiro_Devanagari_Hindi({ variable: "--font-tiro", subsets: ["devanagari"], weight: "400", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Ajmer | 22K gold, Kundan and Meenakari jewellery`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: site.name, description: site.description, images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#21150f" };

const business = {
  "@context": "https://schema.org", "@type": "JewelryStore", name: site.name, url: site.url, description: site.description, foundingDate: String(site.since),
  image: `${site.url}/images/og.jpg`, logo: `${site.url}/images/logo-mark.png`, telephone: site.desks[0].number,
  address: { "@type": "PostalAddress", streetAddress: "Opp. Nagar Nigam, Hotel Ajmer Inn, Churi Bazar", addressLocality: "Ajmer", addressRegion: "Rajasthan", addressCountry: "IN" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "20:00" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${deva.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
        <a href="#main" className="fixed top-3 left-3 z-[100] -translate-y-20 bg-ivory px-5 py-3 text-espresso focus:translate-y-0">Skip to content</a>
        <Intro />
        <MotionRoot>
          <SmoothScroll />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
