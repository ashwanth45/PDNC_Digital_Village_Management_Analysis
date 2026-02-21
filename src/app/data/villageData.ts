export interface VillageData {
  name: string;
  population: {
    total: number;
    ageGroups: {
      range: string;
      members: number;
    }[];
  };
  panchayatMembers: {
    secretary: string;
    sarpanch: string;
    deputySarpanch: string;
    exSarpanch: string;
  };
  schemes: {
    working: number;
    nonWorking: number;
    completed: number;
  };
  exSarpanchImpact: {
    welfarePension: { before: number; after: number };
    agricultureLivelihood: { before: number; after: number };
    housingInfrastructure: { before: number; after: number };
    healthNutritionEducation: { before: number; after: number };
  };
}

export const villagesData: Record<string, VillageData> = {
  Nagireddypally: {
    name: "Nagireddypally",
    population: {
      total: 350,
      ageGroups: [
        { range: "1-15", members: 50 },
        { range: "16-30", members: 150 },
        { range: "31-70", members: 100 },
        { range: "71-90", members: 50 },
      ],
    },
    panchayatMembers: {
      secretary: "Arun",
      sarpanch: "Shekar",
      deputySarpanch: "Sathish",
      exSarpanch: "Kista Reddy",
    },
    schemes: {
      working: 8,
      nonWorking: 3,
      completed: 12,
    },
    exSarpanchImpact: {
      welfarePension: { before: 45, after: 78 },
      agricultureLivelihood: { before: 52, after: 85 },
      housingInfrastructure: { before: 38, after: 72 },
      healthNutritionEducation: { before: 42, after: 80 },
    },
  },
  Sitharampuram: {
    name: "Sitharampuram",
    population: {
      total: 730,
      ageGroups: [
        { range: "1-15", members: 40 },
        { range: "16-30", members: 250 },
        { range: "31-70", members: 330 },
        { range: "71-90", members: 110 },
      ],
    },
    panchayatMembers: {
      secretary: "Mallesh",
      sarpanch: "Chenaiah",
      deputySarpanch: "Ramulu",
      exSarpanch: "Panduranga Reddy",
    },
    schemes: {
      working: 12,
      nonWorking: 5,
      completed: 18,
    },
    exSarpanchImpact: {
      welfarePension: { before: 55, after: 88 },
      agricultureLivelihood: { before: 48, after: 82 },
      housingInfrastructure: { before: 44, after: 78 },
      healthNutritionEducation: { before: 50, after: 86 },
    },
  },
  Rudraram: {
    name: "Rudraram",
    population: {
      total: 1050,
      ageGroups: [
        { range: "1-15", members: 190 },
        { range: "16-30", members: 360 },
        { range: "31-70", members: 410 },
        { range: "71-90", members: 90 },
      ],
    },
    panchayatMembers: {
      secretary: "Mahesh",
      sarpanch: "Yadi Reddy",
      deputySarpanch: "Raju",
      exSarpanch: "Sathish",
    },
    schemes: {
      working: 15,
      nonWorking: 4,
      completed: 22,
    },
    exSarpanchImpact: {
      welfarePension: { before: 60, after: 92 },
      agricultureLivelihood: { before: 58, after: 90 },
      housingInfrastructure: { before: 50, after: 85 },
      healthNutritionEducation: { before: 55, after: 89 },
    },
  },
};
