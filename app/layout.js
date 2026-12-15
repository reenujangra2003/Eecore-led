
import "@fontsource-variable/sora";
import "@fontsource-variable/manrope";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Eecore LED | LED Video Walls and Digital Signage, Delhi",
    template: "%s | Eecore LED",
  },
  description:
    "Eecore LED designs and manufactures LED video walls, digital standees, kiosks and specialty displays in India. Delhi based, since 2016.",
  icons: {
    icon: "/img/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-body">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
