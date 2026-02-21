import { Search } from "lucide-react";
import { useState } from "react";

interface VillageSearchProps {
  onVillageSelect: (village: string) => void;
  selectedVillage: string | null;
}

const villages = ["Nagireddypally", "Sitharampuram", "Rudraram"];

export function VillageSearch({ onVillageSelect, selectedVillage }: VillageSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredVillages = villages.filter((village) =>
    village.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (village: string) => {
    onVillageSelect(village);
    setSearchTerm("");
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search village name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {isOpen && searchTerm && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-20 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {filteredVillages.length > 0 ? (
              filteredVillages.map((village) => (
                <button
                  key={village}
                  onClick={() => handleSelect(village)}
                  className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  {village}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-gray-500">No villages found</div>
            )}
          </div>
        </>
      )}

      {selectedVillage && (
        <div className="mt-3 text-sm text-gray-600">
          Selected: <span className="font-semibold text-blue-600">{selectedVillage}</span>
        </div>
      )}
    </div>
  );
}
