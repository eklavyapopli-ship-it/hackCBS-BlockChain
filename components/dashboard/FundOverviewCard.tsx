// src/components/dashboard/FundOverviewCard.tsx
"use client";

interface FundProps {
  name: string;
  aum: string;
  roi: string;
}

export default function FundOverviewCard({ name, aum, roi }: FundProps) {
  return (
    <div className="border border-gray-200 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
      <div className="text-sm text-gray-500">Assets Under Management:</div>
      <div className="text-xl font-bold mb-2 text-gray-800">{aum}</div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">ROI</span>
        <span className="font-semibold text-green-600">{roi}</span>
      </div>
    </div>
  );
}
