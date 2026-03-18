import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import AIOrb from "@/components/three/AIOrb";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlaceIQ — AI-Powered Placement & Internship Portal",
  description: "Discover internships and jobs, analyze your resume with AI, and land your dream career. The next-generation 3D placement portal for students and recruiters.",
  keywords: ["placement portal", "internships", "jobs", "AI career", "recruitment", "campus placement"],
  openGraph: {
    title: "PlaceIQ — AI-Powered Placement Portal",
    description: "3D immersive career platform for students and recruiters",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <AIOrb />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
