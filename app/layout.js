export const dynamic = "force-dynamic";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getSettings } from "../lib/settings";
import { SITE_URL } from "../lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});
const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

export async function generateMetadata() {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `Everyday calculators — with the working shown | ${s.siteName}`,
      template: `%s — with the working shown | ${s.siteName}`,
    },
    description: s.description,
    openGraph: {
      type: "website",
      siteName: s.siteName,
      title: `${s.siteName} — ${s.tagline}`,
      description: s.description,
      url: SITE_URL,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${s.siteName} — everyday calculators, with the working shown`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.siteName} — ${s.tagline}`,
      description: s.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSettings();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {settings.announcement?.enabled && settings.announcement?.text ? (
          <div className="announce">{settings.announcement.text}</div>
        ) : null}
        <Header siteName={settings.siteName} tagline={settings.tagline} />
        <main>{children}</main>
        <Footer settings={settings} />
        {settings.adsensePublisherId ? (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${settings.adsensePublisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
