export const dynamic = "force-dynamic";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getSettings } from "../lib/settings";
import { SITE_URL } from "../lib/site";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export async function generateMetadata() {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${s.siteName} — ${s.tagline}`,
      template: `%s | ${s.siteName}`,
    },
    description: s.description,
    openGraph: {
      type: "website",
      siteName: s.siteName,
      title: `${s.siteName} — ${s.tagline}`,
      description: s.description,
      url: SITE_URL,
    },
    twitter: {
      card: "summary",
      title: `${s.siteName} — ${s.tagline}`,
      description: s.description,
    },
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSettings();
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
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
