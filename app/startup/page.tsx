"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Coins, BarChart3 } from "lucide-react";

export default function StartupDashboard() {
  const cards = [
    {
      title: "Apply for Funding",
      desc: "Submit your project proposal and funding request to VCs.",
      icon: <Coins className="w-10 h-10 text-blue-600" />,
      href: "/startup/apply",
      gradient: "from-blue-100 to-blue-50 hover:from-blue-200 hover:to-white",
    },
    {
      title: "Funding Status",
      desc: "Track your funding application and approval progress.",
      icon: <LineChart className="w-10 h-10 text-emerald-600" />,
      href: "/startup/funding-status",
      gradient: "from-emerald-100 to-emerald-50 hover:from-emerald-200 hover:to-white",
    },
    {
      title: "Reports & Analytics",
      desc: "View investment insights and performance reports.",
      icon: <BarChart3 className="w-10 h-10 text-purple-600" />,
      href: "/startup/reports",
      gradient: "from-purple-100 to-purple-50 hover:from-purple-200 hover:to-white",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-10">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 text-gray-900"
        >
          🚀 Startup Dashboard
        </motion.h1>

        <p className="text-gray-600 mb-10 text-lg">
          Manage your funding applications, track progress, and explore analytics — all in one place.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Link href={card.href}>
                <Card
                  className={`bg-gradient-to-br ${card.gradient} border border-gray-200 shadow-md rounded-2xl transition-all duration-300`}
                >
                  <CardHeader className="flex flex-col items-start space-y-3">
                    <div className="p-3 bg-white rounded-full shadow-sm">{card.icon}</div>
                    <CardTitle className="text-xl font-semibold text-gray-800">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{card.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
