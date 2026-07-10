import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { properties } from '../data/properties';

export default function Infrastructure() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const amenities = [
    { icon: "🛏️", title: "Fully Furnished & Comfortable Rooms" },
    { icon: "🔒", title: "Safe & Secure Environment" },
    { icon: "⚡", title: "24*7 Power Backup & Professional Maintenance" },
    { icon: "📶", title: "Unlimited High-speed Wi-Fi" },
    { icon: "🍲", title: "Hygienic & Home-like Food" },
    { icon: "📍", title: "Prime Location & Accessibility" },
    { icon: "🎮", title: "Recreational Facilities & Common Areas" },
    { icon: "💰", title: "Affordable & Flexible Plans" },
  ];

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(properties.length / 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Infrastructure<br />
              <span className="text-orange-600">PG Now</span>
            </h1>
            <Link to="/listings" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl inline-flex items-center gap-3 text-lg">
              View Rooms ⚡
            </Link>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="/images/banner/pg-banner1.jpg" alt="PG Room" className="w-full" />
          </div>
        </div>
      </div>

      {/* Daily Lives Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-[#fff8eb] p-8 rounded-3xl">
              <h2 className="text-5xl font-bold text-gray-800">Daily<br />lives</h2>
            </div>
            <img 
              src="https://randomuser.me/api/portraits/men/32.jpg" 
              alt="Man with binoculars" 
              className="mt-[-80px] w-80 mx-auto rounded-3xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 gap-6">
            {amenities.map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow">
                <div className="text-4xl">{item.icon}</div>
                <p className="font-medium">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-3">Unmatched Amenities for a <span className="text-orange-600">Comfortable Stay!</span></h2>
          <p className="text-gray-600 mb-12">Best PG near Amity University Noida</p>

          <div className="relative overflow-hidden">
            <div 
              className="flex gap-8 transition-transform duration-700"
              style={{ transform: `translateX(-${currentIndex * 33}%)` }}
            >
              {properties.concat(properties).map((property, index) => (
                <div key={index} className="min-w-[32%] bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition">
                  <img src={property.image} alt={property.title} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2">{property.title}</h3>
                    <p className="text-gray-500 mb-4">{property.location}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-bold text-orange-600">₹{Math.min(...Object.values(property.price))}</span>
                      </div>
                      <Link to={`/house/${property.id}`} className="bg-orange-600 text-white px-6 py-3 rounded-2xl text-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}