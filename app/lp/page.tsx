"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import FundOverviewCard from "@/components/dashboard/FundOverviewCard";
import { BarChart3, Wallet, TrendingUp } from "lucide-react";

export default function LPDashboard() {
  const mockFunds = [
    { id: 1, name: "Tech Growth Fund", aum: "2.5M USDC", roi: "18%" },
    { id: 2, name: "Green Future Fund", aum: "1.2M USDC", roi: "12%" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-6 md:px-12 py-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Limited Partner Dashboard</h1>
          <p className="text-gray-600 text-sm md:text-base">
            Track your investments, analyze returns, and invest in verified on-chain funds.
          </p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <Link href="/lp/invest">
            <Button className="px-5 py-2">Invest in Fund</Button>
          </Link>
          <Link href="/lp/performance">
            <Button variant="outline" className="px-5 py-2">View Analytics</Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: <Wallet className="w-8 h-8 text-blue-600" />,
            title: "Total Invested",
            value: "$3.7M USDC",
          },
          {
            icon: <TrendingUp className="w-8 h-8 text-green-600" />,
            title: "Average ROI",
            value: "15.2%",
          },
          {
            icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
            title: "Active Funds",
            value: "2",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-blue-50 p-3 rounded-xl">{stat.icon}</div>
              <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </section>

      {/* Fund Cards */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Investments</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {mockFunds.map((fund) => (
            <div
              key={fund.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
            >
              <FundOverviewCard {...fund} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-20 text-center bg-blue-50 py-12 px-6 rounded-3xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Expand Your Investment Portfolio
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover new on-chain venture funds, monitor ROI in real-time, and invest confidently with full transparency.
        </p>
        <Link href="/lp/invest">
          <Button className="px-6 py-3 text-lg">Explore Funds</Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-500 text-sm border-t pt-6">
        © {new Date().getFullYear()} TrustChain — Empowering Smart Investments.
      </footer>
    </main>
  );
}
