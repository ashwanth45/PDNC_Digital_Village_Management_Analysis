import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { VillageData } from "../data/villageData";

interface SchemesChartProps {
  data: VillageData;
}

export function SchemesChart({ data }: SchemesChartProps) {
  const schemeCategories = [
    { category: "Welfare & Pension", working: data.schemes.working * 0.25, nonWorking: data.schemes.nonWorking * 0.25, completed: data.schemes.completed * 0.25 },
    { category: "Agriculture & Livelihood", working: data.schemes.working * 0.3, nonWorking: data.schemes.nonWorking * 0.3, completed: data.schemes.completed * 0.3 },
    { category: "Housing & Infrastructure", working: data.schemes.working * 0.25, nonWorking: data.schemes.nonWorking * 0.25, completed: data.schemes.completed * 0.25 },
    { category: "Health, Nutrition & Education", working: data.schemes.working * 0.2, nonWorking: data.schemes.nonWorking * 0.2, completed: data.schemes.completed * 0.2 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Village Schemes Status</h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
          <p className="text-green-700 text-sm">Working Schemes</p>
          <p className="text-3xl font-bold text-green-600">{data.schemes.working}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
          <p className="text-red-700 text-sm">Non-Working Schemes</p>
          <p className="text-3xl font-bold text-red-600">{data.schemes.nonWorking}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
          <p className="text-blue-700 text-sm">Completed Schemes</p>
          <p className="text-3xl font-bold text-blue-600">{data.schemes.completed}</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={schemeCategories}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" angle={-15} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="working" fill="#22c55e" name="Working" />
          <Bar dataKey="nonWorking" fill="#ef4444" name="Non-Working" />
          <Bar dataKey="completed" fill="#3b82f6" name="Completed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
