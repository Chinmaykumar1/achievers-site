import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Achievers — Where Discipline Meets Excellence",
    template: "%s | Achievers Institute",
  },
  description:
    "Achievers is an elite coaching institute for IIT-JEE, NEET, CUET, and Classes 9–12. Founded by an IITian and an Army Officer, our Super 30 batches ensure personalized mentorship and maximum results.",
  keywords: [
    "IIT-JEE coaching",
    "NEET coaching",
    "CUET preparation",
    "Super 30",
    "Achievers institute",
    "elite academy",
  ],
  openGraph: {
    title: "Achievers — Where Discipline Meets Excellence",
    description:
      "Elite coaching institute with Super 30 batches. IIT-JEE, NEET, CUET, Classes 9–12.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="antialiased font-poppins bg-white text-navy-800">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
