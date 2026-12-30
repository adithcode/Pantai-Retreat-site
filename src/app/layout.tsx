import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const sans = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

const title = "Pantai Retreat Villa Azhikode | Private Beach Villa in Thrissur, Kerala";
const description = "A private four-bedroom beach villa next to Munakkal Beach, Azhikode, Kerala. For family stays and celebrations of up to 16 overnight guests. From ₹7,000 per night.";

export const metadata: Metadata = {
  metadataBase: new URL("https://thcgroup.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", images: ["/share.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${serif.variable} ${sans.variable}`}>
      <body className="bg-sand-50 text-ocean-900 min-h-screen flex flex-col antialiased selection:bg-gold-200 selection:text-ocean-900">
        {children}
      </body>
    </html>
  );
}
