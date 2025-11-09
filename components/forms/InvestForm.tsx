// src/components/forms/InvestForm.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function InvestForm() {
  const [amount, setAmount] = useState("");
  const [fund, setFund] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Investing ${amount} USDC into ${fund}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 p-6 bg-white rounded-2xl border shadow-sm"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Select Fund
        </label>
        <select
          value={fund}
          onChange={(e) => setFund(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="">Choose Fund</option>
          <option value="Tech Growth Fund">Tech Growth Fund</option>
          <option value="Green Future Fund">Green Future Fund</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Investment Amount (USDC)
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter amount"
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Confirm Investment
      </Button>
    </form>
  );
}
