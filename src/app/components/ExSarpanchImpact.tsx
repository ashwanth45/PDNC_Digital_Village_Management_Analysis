import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { VillageData } from "../data/villageData";

interface ExSarpanchImpactProps {
  data: VillageData;
}

export function ExSarpanchImpact({ data }: ExSarpanchImpactProps) {
  const impactData = [
    {
      category: "Welfare & Pension",
      before: data.exSarpanchImpact.welfarePension.before,
      after: data.exSarpanchImpact.welfarePension.after,
    },
    {
      category: "Agriculture & Livelihood",
      before: data.exSarpanchImpact.agricultureLivelihood.before,
      after: data.exSarpanchImpact.agricultureLivelihood.after,
    },
    {
      category: "Housing & Infrastructure",
      before: data.exSarpanchImpact.housingInfrastructure.before,
      after: data.exSarpanchImpact.housingInfrastructure.after,
    },
    {
      category: "Health, Nutrition & Education",
      before: data.exSarpanchImpact.healthNutritionEducation.before,
      after: data.exSarpanchImpact.healthNutritionEducation.after,
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-2">Ex-Sarpanch Measurable Impact</h2>
      <p className="text-gray-600 mb-6">
        Led by: <span className="font-bold text-orange-600">{data.panchayatMembers.exSarpanch}</span>
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={impactData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" angle={-15} textAnchor="end" height={100} />
          <YAxis label={{ value: 'Performance (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="before" fill="#94a3b8" name="Before" />
          <Bar dataKey="after" fill="#10b981" name="After" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {impactData.map((item) => (
          <div key={item.category} className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-semibold text-gray-700 mb-2">{item.category}</p>
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-500">Before</p>
                <p className="text-xl font-bold text-gray-600">{item.before}%</p>
              </div>
              <div className="text-2xl text-green-500">→</div>
              <div>
                <p className="text-xs text-gray-500">After</p>
                <p className="text-xl font-bold text-green-600">{item.after}%</p>
              </div>
              <div className="ml-auto">
                <p className="text-xs text-gray-500">Improvement</p>
                <p className="text-xl font-bold text-green-600">+{item.after - item.before}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
