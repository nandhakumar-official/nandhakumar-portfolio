import type { Metadata } from "next";
import { DM_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nandhakumar Chinnasami — Full Stack Developer",
  description:
    "Nandhakumar Chinnasami is a full stack developer building thoughtful digital products and production healthcare SaaS experiences.",
  authors: [
    {
      name: "Nandhakumar Chinnasami",
      url: "https://github.com/nandhakumar-official",
    },
  ],
  creator: "Nandhakumar Chinnasami",
  openGraph: {
    title: "Nandhakumar Chinnasami — Full Stack Developer",
    description:
      "Full stack developer building thoughtful digital products and production healthcare SaaS experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
