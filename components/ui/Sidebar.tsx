"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Briefcase, Users, BarChart3, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VCSidebar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/vc", label: "Dashboard", icon: Home },
    { href: "/vc/startups", label: "Startups", icon: Briefcase },
    { href: "/vc/lps", label: "LPs", icon: Users },
    { href: "/vc/reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white shadow-lg flex flex-col justify-between border-r border-gray-200">
      {/* Logo Section */}
      <div>
        <div className="flex items-center justify-center h-20 border-b border-gray-200">
          <h1 className="text-2xl font-semibold text-blue-700">
            TrustChain VC
          </h1>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex flex-col px-4 gap-2">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all",
                  active && "bg-blue-100 text-blue-700 font-medium"
                )}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Wallet Connect Section */}
      <div className="border-t border-gray-200 p-4">
        <ConnectButton chainStatus="icon" showBalance={false} />
      </div>
    </aside>
  );
}
