"use client";

export default function FundCard({
  name,
  totalCapital,
  activeInvestments,
}: {
  name: string;
  totalCapital: string;
  activeInvestments: number;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 mt-1">Total Capital: {totalCapital}</p>
      <p className="text-sm text-gray-500">Active Investments: {activeInvestments}</p>
    </div>
  );
}
