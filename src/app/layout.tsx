import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'Lise | Antalya Döşemealtı\'nın Lezzet Durağı',
  description: 'Antalya Döşemealtı\'nda geleneksel lezzetler ve eşsiz atmosfer. Lise\'de unutulmaz bir akşam yemeği deneyimi için hemen rezervasyon yapın.',
  openGraph: {
    "title": "Lise Restoran",
    "description": "Antalya'nın kalbinde unutulmaz lezzetler.",
    "siteName": "Lise"
  },
};

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
