import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-058ZZ72VSB";

const consentInitScript = `(function(){try{var c=localStorage.getItem("vital-cookie-consent");if(c==="rejected"){window["ga-disable-${GA_MEASUREMENT_ID}"]=true;}}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vital · Performance & health optimisation for real life.",
    template: "%s · Vital",
  },
  description:
    "A modern health and performance publication for real people. Practical guides on training, recovery, nutrition, lifestyle and performance, without biohacking theatre, influencer noise or supplement hype.",
  metadataBase: new URL("https://vital.example.com"),
  verification: {
    google: "uaqKtH3Bn3dWYmokFKAtu9TjJqySXE3gdIz8uJWzGD0",
  },
  openGraph: {
    title: "Vital · Performance & health optimisation for real life.",
    description:
      "Practical guides on training, recovery, nutrition, lifestyle and performance, written for real people, not influencers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-cream font-sans selection:bg-cream selection:text-ink">
        {children}
        <CookieBanner />
      </body>
      <Script id="ga-consent-init" strategy="beforeInteractive">
        {consentInitScript}
      </Script>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
    </html>
  );
}
