import { useState } from 'react';

const menuData = {
  Breakfast: [
    { day: "Monday", dish: "Aloo Paratha + Hari Chutney" },
    { day: "Tuesday", dish: "Pasta" },
    { day: "Wednesday", dish: "Plain Paratha + Aloo Sabji" },
    { day: "Thursday", dish: "Idli Sambar" },
    { day: "Friday", dish: "Onion Paratha" },
    { day: "Saturday", dish: "Bread Toast + Tea" },
    { day: "Sunday", dish: "Chole Bhature" },
  ],
  Lunch: [
    { day: "Monday", dish: "Rice + Dal + Seasonal Vegetable" },
    { day: "Tuesday", dish: "Sabji + Poori + Kashmiri Kheer" },
    { day: "Wednesday", dish: "-" },
    { day: "Thursday", dish: "Rice + Dal + Seasonal Vegetable" },
    { day: "Friday", dish: "-" },
    { day: "Saturday", dish: "-" },
    { day: "Sunday", dish: "Shah Paneer + Rice + Roti + Chicken Curry" },
  ],
  "Tea Snacks": [
    { day: "Monday", dish: "Samosa / Kachori / Aloo Naan / Dal" },
    { day: "Tuesday", dish: "Veg Lollipop / Bread Pakoda / Mix" },
    { day: "Wednesday", dish: "Veg Pakoda / Noodle / Pasta / Chawmin / Aloo" },
    { day: "Thursday", dish: "-" },
    { day: "Friday", dish: "-" },
    { day: "Saturday", dish: "-" },
    { day: "Sunday", dish: "-" },
  ],
  Dinner: [
    { day: "Monday", dish: "Rice + Dal + Seasonal Vegetable" },
    { day: "Tuesday", dish: "-" },
    { day: "Wednesday", dish: "-" },
    { day: "Thursday", dish: "-" },
    { day: "Friday", dish: "-" },
    { day: "Saturday", dish: "-" },
    { day: "Sunday", dish: "-" },
  ],
};

const foodImages = {
  Breakfast: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600",
  Lunch: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600",
  "Tea Snacks": "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600",
  Dinner: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600",
};

export default function FoodMenu() {
  const [activeTab, setActiveTab] = useState("Breakfast");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-b from-white to-gray-50 pt-20 pb-12">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-2">FOOD MENU</h1>
          <p className="text-2xl text-orange-600 font-medium">FRESH & DELICIOUS</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-6 -mt-6 relative z-10">
        <div className="flex justify-center bg-white rounded-3xl shadow p-2 max-w-md mx-auto">
          {["Breakfast", "Lunch", "Tea Snacks", "Dinner"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-3xl text-sm font-medium transition-all ${
                activeTab === tab 
                  ? "bg-blue-600 text-white shadow" 
                  : "hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Card */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Menu Table */}
            <div className="p-8">
              <table className="w-full">
                <thead>
                  <tr className="bg-orange-500 text-white">
                    <th className="py-4 px-6 text-left rounded-tl-3xl">Week</th>
                    <th className="py-4 px-6 text-left">Dish</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {menuData[activeTab].map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-4 px-6 font-medium">{item.day}</td>
                      <td className="py-4 px-6 text-gray-700">{item.dish}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Food Image */}
            <div className="hidden md:block relative">
              <img 
                src={foodImages[activeTab]} 
                alt={activeTab} 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 right-6 bg-white/90 px-4 py-2 rounded-2xl text-sm font-medium shadow">
                {activeTab}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-blue-50 rounded-3xl p-8 text-sm">
          <strong>Note:</strong>
          <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-600">
            <li>Tea menu may be changed without any prior notice.</li>
            <li>Tea and Pickle are given daily in breakfast and evening snacks.</li>
            <li>Food services vary depending on the property you are staying at PGNOW.</li>
          </ul>
        </div>
      </div>

      {/* Bottom Description */}
      <div className="max-w-5xl mx-auto px-6 py-16 text-center text-gray-600">
        <p className="mb-8">
          Best PG in Sector 125 Noida with Delicious Food- Perfect Stay for Amity Students!
        </p>
        <p className="text-sm max-w-3xl mx-auto">
          Are you searching for the best PG in Sector 125 Noida that offers not just comfort but also a nutritious and tasty food menu? 
          Designed especially for Amity students, this PG provides a home-like living experience...
        </p>
      </div>
    </div>
  );
}