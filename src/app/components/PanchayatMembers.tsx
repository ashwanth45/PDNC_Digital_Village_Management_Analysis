import { Users, UserCheck, UserCog, History } from "lucide-react";
import { VillageData } from "../data/villageData";

interface PanchayatMembersProps {
  data: VillageData;
}

export function PanchayatMembers({ data }: PanchayatMembersProps) {
  const members = [
    {
      title: "Secretary",
      name: data.panchayatMembers.secretary,
      icon: UserCog,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Sarpanch",
      name: data.panchayatMembers.sarpanch,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Deputy Sarpanch",
      name: data.panchayatMembers.deputySarpanch,
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Ex-Sarpanch",
      name: data.panchayatMembers.exSarpanch,
      icon: History,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Gram Panchayat Members</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {members.map((member) => {
          const Icon = member.icon;
          return (
            <div
              key={member.title}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className={`p-3 rounded-full ${member.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{member.title}</p>
                <p className="font-bold text-lg">{member.name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
