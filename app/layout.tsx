import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChat from "@/components/AIChat"; // <-- Import sudah benar

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ulul Azmi | Fullstack Developer Portfolio",
  description: "Modern portfolio of Ulul Azmi, highlighting expertise in Web, Mobile, and IoT development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${jakarta.className} bg-slate-950 text-slate-200 antialiased flex flex-col min-h-screen`}>
        <Navbar />
        
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer />
        
        {/* <-- Ini bagian yang terlewat, memanggil AI Chat agar muncul di layar --> */}
        <AIChat />
        
      </body>
    </html>
  );
}