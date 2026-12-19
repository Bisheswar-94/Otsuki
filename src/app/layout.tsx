import type { Metadata } from "next";
import "./globals.css";
import "./drop.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "OTSUKI — Step Into Your Identity",
  description: "Footwear for every move. Discover the OTSUKI collection.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <div className="announcement">CONCEPT PREVIEW · PHOTO REFERENCES ONLY · SAMPLE PRODUCTS, NOT FOR SALE <span>✳</span></div>
    <Header />{children}
    <footer className="footer"><div className="footer-top"><span className="footer-wordmark">OTSUKI®</span><p>STEP INTO<br/>YOUR IDENTITY.</p></div>
      <div className="footer-bottom"><span>© 2026 OTSUKI. ALL RIGHTS RESERVED.</span><span>MADE FOR EVERY MOVE.</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  </body></html>;
}
