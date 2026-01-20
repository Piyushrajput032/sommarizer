import type { Metadata } from "next";
import { Source_Sans_3 as FontSans } from "next/font/google";
import "./globals.css";

const fontSans=FontSans({
  variable:'--font-sons',
  subsets:['latin'],
  weight:['200','300','400','500','600']
})

export const metadata: Metadata = {
  title: "Summary App",
  description: "AI Summarizer for Files",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontSans.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
