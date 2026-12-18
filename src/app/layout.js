import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import WhatsAppButton from "@/components/WhatsAppButton/WhatsappButton";


const outfit = Outfit({
  subsets: ["latin"],
})

export const metadata = {
  title: "Greenery Institute",
  description: "Bangladesh's first Science and Technology Institute dedicated to Solar PV and EV Charging Technology, powered by Greenery Energy Solution.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={` ${outfit.className} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        <WhatsAppButton />
      </body>
    </html>
  );
}
