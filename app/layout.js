import { Manrope, Newsreader } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--serif", style: ["normal", "italic"] });

export const metadata = {
  title: "EvolveIR 2027",
  description: "Workshop on Evolving Information Retrieval and Recommendation Systems at ECIR 2027."
};

// Public site code (stats stay private behind GoatCounter login).
const goatSite = process.env.NEXT_PUBLIC_GOATCOUNTER_SITE || "evolveir2027";
// Only inject on the GitHub Pages build (basePath set), not during local next dev.
const trackVisits = Boolean(process.env.NEXT_PUBLIC_BASE_PATH);

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>
        {children}
        {trackVisits && goatSite ? (
          <Script
            src="https://gc.zgo.at/count.js"
            data-goatcounter={`https://${goatSite}.goatcounter.com/count`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        ) : null}
      </body>
    </html>
  );
}
