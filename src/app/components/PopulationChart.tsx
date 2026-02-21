import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { VillageData } from "../data/villageData";

interface PopulationChartProps {
  data: VillageData;
}

export function PopulationChart({ data }: PopulationChartProps) {
  const chartData = data.population.ageGroups.map((group) => ({
    ageRange: group.range,
    members: group.members,
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-2">Village Population</h2>
      <p className="text-gray-600 mb-6">
        Total Population: <span className="font-bold text-blue-600">{data.population.total}</span>
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="ageRange" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="members" fill="#3b82f6" name="Members" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
