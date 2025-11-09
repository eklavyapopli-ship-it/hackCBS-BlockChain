"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";

export default function VCNavbar() {
  return (
    <nav className="flex justify-between items-center bg-white shadow-md px-6 py-4">
      <Link href="/" className="text-2xl font-semibold text-blue-700">
        TrustChain VC
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/vc" className="text-gray-700 hover:text-blue-700">
          Dashboard
        </Link>
        <Link href="/vc/startups" className="text-gray-700 hover:text-blue-700">
          Startups
        </Link>
        <Link href="/vc/lps" className="text-gray-700 hover:text-blue-700">
          LPs
        </Link>

        <ConnectButton />
      </div>
    </nav>
  );
}
