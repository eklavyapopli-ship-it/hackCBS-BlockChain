"use client";

export default function StartupCard({
  name,
  category,
  valuation,
  equity,
}: {
  name: string;
  category: string;
  valuation: string;
  equity: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 mt-1">{category}</p>
      <p className="text-sm text-gray-500 mt-2">Valuation: {valuation}</p>
      <p className="text-sm text-gray-500">Equity: {equity}</p>
    </div>
  );
}
