import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav/TopNav";
import Footer from "@/components/Footer/Footer";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zentoro",
  description: "Top staffing solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${raleway.className} antialiased`}>
        <TopNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
