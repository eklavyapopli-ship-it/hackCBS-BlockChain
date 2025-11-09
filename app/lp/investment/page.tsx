// src/app/lp/invest/page.tsx
"use client";

import { InvestForm } from "@/components/forms/InvestForm";

export default function InvestPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Invest in a Fund</h1>
      <p className="text-gray-600 mb-8">
        Choose a fund and contribute USDC or ETH to receive LP tokens.
      </p>

      <div className="max-w-xl">
        <InvestForm />
      </div>
    </section>
  );
}
