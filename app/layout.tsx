// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import { Providers } from "@/lib/config/wagmi"; // Wagmi + Wallet provider

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "TrustChain | On-Chain VC Fund",
  description:
    "Transparent, decentralized venture capital fund infrastructure — powered by blockchain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-gray-50 text-gray-900 min-h-screen`}
      >
        <Providers>
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
