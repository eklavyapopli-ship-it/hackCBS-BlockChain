"use client";

import Link from "next/link";
import { Building2, Users2, BarChart3, FileText, PlusCircle } from "lucide-react";

export default function VCHomePage() {
  const sections = [
    {
      title: "Create Fund",
      href: "/vc/create-fund",
      desc: "Launch a new venture fund and onboard Limited Partners (LPs).",
      icon: <PlusCircle className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Manage Funds",
      href: "/vc/manage-funds",
      desc: "Oversee active funds, LP commitments, and performance metrics.",
      icon: <Building2 className="w-8 h-8 text-indigo-600" />,
    },
    {
      title: "Proposals",
      href: "/vc/proposals",
      desc: "Review, approve, or reject startup investment proposals seamlessly.",
      icon: <FileText className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "Analytics",
      href: "/vc/analytics",
      desc: "Track portfolio ROI, fund performance, and capital efficiency.",
      icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
    },
  ];

  const stats = [
    { label: "Active Funds", value: "3", color: "text-blue-600" },
    { label: "LPs Onboarded", value: "42", color: "text-emerald-600" },
    { label: "Total AUM", value: "$8.5M", color: "text-indigo-600" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-6 md:px-12 py-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-6 mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Venture Capital Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Manage your venture funds, LPs, and investments effortlessly.
          </p>
        </div>
      </header>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`text-3xl font-semibold ${stat.color} mt-2`}>{stat.value}</p>
          </div>
        ))}
      </section>

      {/* Main Actions */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Fund Management Tools</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section, index) => (
            <Link key={index} href={section.href}>
              <div className="bg-white border border-gray-200 hover:shadow-md rounded-2xl p-6 transition-all cursor-pointer group">
                <div className="flex items-center justify-center mb-4 bg-blue-50 rounded-xl w-14 h-14 group-hover:scale-105 transition">
                  {section.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{section.title}</h3>
                <p className="text-gray-500 mt-2 text-sm">{section.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mt-20 bg-blue-50 py-12 px-6 rounded-3xl text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Grow with <span className="text-blue-600">TrustChain</span>
        </h2>
        <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
          Expand your portfolio and attract new LPs with on-chain fund transparency and smart contracts that ensure accountability.
        </p>
        <Link href="/vc/create-fund">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg transition">
            Launch New Fund
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-500 text-sm border-t pt-6">
        © {new Date().getFullYear()} TrustChain — Empowering Smart Capital.
      </footer>
    </main>
  );
}
