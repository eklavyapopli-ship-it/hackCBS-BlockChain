// src/components/ui/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccount } from "wagmi";
import { Button } from "./Button";

export default function Navbar() {
  const pathname = usePathname();
  const { address, isConnected } = useAccount();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "LP Dashboard", href: "/lp" },
    { name: "VC Dashboard", href: "/vc" },
    { name: "Startup", href: "/startup" },
  ];

  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        <Link href="/" className="font-bold text-xl text-blue-600">
          TrustChain
        </Link>

        <nav className="flex gap-6 items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium hover:text-blue-600 ${
                pathname === item.href ? "text-blue-600" : "text-gray-600"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {isConnected ? (
            <div className="text-xs font-mono px-3 py-1 bg-gray-100 rounded-lg">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </div>
          ) : (
            <Button onClick={() => alert("Wallet connect logic here")}>
              Connect Wallet
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
