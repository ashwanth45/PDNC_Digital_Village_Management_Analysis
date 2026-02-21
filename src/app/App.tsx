import { useState } from "react";
import { Building2 } from "lucide-react";
import { VillageSearch } from "./components/VillageSearch";
import { PopulationChart } from "./components/PopulationChart";
import { PanchayatMembers } from "./components/PanchayatMembers";
import { SchemesChart } from "./components/SchemesChart";
import { ExSarpanchImpact } from "./components/ExSarpanchImpact";
import { ImageUpload } from "./components/ImageUpload";
import { villagesData } from "./data/villageData";

export default function App() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);

  const villageData = selectedVillage ? villagesData[selectedVillage] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Digital Village Management System
              </h1>
              <p className="text-gray-600">Dashboard - Village Analytics & Management</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Select Village</h2>
          <VillageSearch
            onVillageSelect={setSelectedVillage}
            selectedVillage={selectedVillage}
          />
        </div>

        {/* Village Data Display */}
        {villageData ? (
          <div className="space-y-8">
            {/* Village Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg p-8 text-white">
              <h2 className="text-4xl font-bold mb-2">{villageData.name}</h2>
              <p className="text-blue-100">Complete village information and analytics</p>
            </div>

            {/* Population Chart */}
            <PopulationChart data={villageData} />

            {/* Panchayat Members */}
            <PanchayatMembers data={villageData} />

            {/* Schemes Chart */}
            <SchemesChart data={villageData} />

            {/* Ex-Sarpanch Impact */}
            <ExSarpanchImpact data={villageData} />

            {/* Image Upload */}
            <ImageUpload />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              Welcome to Digital Village Management System
            </h3>
            <p className="text-gray-600 mb-6">
              Please select a village from the search bar above to view comprehensive analytics,
              population data, panchayat member information, scheme status, and more.
            </p>
            <div className="inline-flex flex-col gap-2 text-left bg-blue-50 p-6 rounded-lg">
              <p className="font-semibold text-blue-900 mb-2">Available Villages:</p>
              <div className="space-y-1 text-blue-700">
                <p>• Nagireddypally (Population: 350)</p>
                <p>• Sitharampuram (Population: 730)</p>
                <p>• Rudraram (Population: 1,050)</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            © 2026 Digital Village Management System - Powered by CNN Technology
          </p>
        </div>
      </footer>
    </div>
  );
}
