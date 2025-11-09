"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", investment: 20000 },
  { month: "Feb", investment: 40000 },
  { month: "Mar", investment: 30000 },
  { month: "Apr", investment: 50000 },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-semibold mb-6">Reports & Analytics</h1>

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Monthly Investment Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="investment" fill="#2563eb" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
