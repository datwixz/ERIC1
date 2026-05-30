import type { Metadata } from "next"; // Adăugăm tipul pentru Metadata
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// AICI SE PUN METADATELE (Apar în tab-ul browserului și pe Google)
export const metadata: Metadata = {
  title: "Proiectul Meu Fain",
  description: "Creat cu Next.js, Tailwind și multă pasiune",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white text-gray-900`}
      >
        {/* Navbar-ul este fixat sus */}
     <NavBar/>

        {/* Main-ul primește padding-top (pt-16) ca să nu intre sub Navbar */}
        <main className="pt-16 min-h-screen">
          {children}
        </main>

     <Footer/>
      </body>
    </html>
  );
}
