import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", weight: ["400","600","700","800"] });
const jakarta   = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["400","500","600","700"] });
const mono      = Space_Mono({ subsets: ["latin"], variable: "--font-space-mono", weight: ["400","700"] });

export const metadata: Metadata = {
  title: "EcoFriends — Animal Welfare, Accounted For",
  description: "Student-run animal welfare at BRAC University. Every taka, tracked.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}