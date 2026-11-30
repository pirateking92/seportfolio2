// app/layout.tsx
import { Indie_Flower, Alegreya } from "next/font/google";
import "/src/app/globals.css";
import "flowbite/dist/flowbite.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisScrollProvider from "./providers/lenis-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const headingFont = Indie_Flower({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-headingFont",
  display: "swap",
});

const bodyFont = Alegreya({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bodyfont",
  display: "swap",
});

export const metadata = {
  title: "Sepy Baghaei",
  description: "Sepy Baghaei, theatre director & playwright based in London",
  icons: {
    icon: "/2.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="bg-black-to-navy flex flex-col min-h-dvh bg-no-repeat bg-fixed">
        <LenisScrollProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <SpeedInsights />
        </LenisScrollProvider>
      </body>
    </html>
  );
}
