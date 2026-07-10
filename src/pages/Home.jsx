import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { properties } from '../data/properties';

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const locations = [
    "Sector 126 Noida", "Sector 125 Noida", "Amity University Noida",
    "HCL Company Noida", "Assian Business School Noida"
  ];

  const amenities = [
    { icon: "🌐", title: "Free WiFi" },
    { icon: "💧", title: "R.O. Water" },
    { icon: "🏠", title: "Feel Like Home" },
    { icon: "⚡", title: "24*7 Power" },
    { icon: "🅿️", title: "Parking" },
    { icon: "❄️", title: "Fully AC" },
  ];

  // Auto slide for amenities
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % amenities.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Counter Animation for Stats
  useEffect(() => {
    const animateValue = (id, start, end, duration) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        const element = document.getElementById(id);
        if (element) {
          element.textContent = value + (id === 'count4' ? '' : '+');
        }
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateValue('count1', 0, 10, 1200);
          animateValue('count2', 0, 1500, 1500);
          animateValue('count3', 0, 4500, 1800);
          animateValue('count4', 0, 2015, 2000);
          observer.disconnect();
        }
      });
    });

    const statsSection = document.querySelector('.bg-\\[\\#f8fafc\\]');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-[#fffaf0] py-16">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              COMFORTABLE & AFFORDABLE<br />
              PG ROOMS JUST FOR <span className="text-orange-600">YOU!</span>
            </h1>

            <div className="flex items-center gap-6">
              <div className="text-5xl">👇</div>
              <Link to="/listings" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl text-xl font-semibold flex items-center gap-3">
                View Rooms <span className="text-2xl">⚡</span>
              </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-2 max-w-md">
              <div className="flex items-center bg-gray-100 rounded-2xl px-6 py-4">
                <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="flex-1 bg-transparent outline-none text-lg">
                  <option value="">Select your ideal PG room</option>
                  {locations.map((loc, i) => <option key={i} value={loc}>{loc}</option>)}
                </select>
                <button onClick={() => selectedLocation && alert(`Searching in ${selectedLocation}`)} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-2xl font-semibold">
                  PG Now
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src="/images/banner/pg-banner1.jpg" alt="PG" className="rounded-3xl shadow-xl h-full object-cover" />
            <div className="space-y-4">
              <img src="/images/banner/pg-banner1.jpg" alt="PG" className="rounded-3xl shadow-xl" />
              <img src="/images/banner/pg-banner1.jpg" alt="PG" className="rounded-3xl shadow-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* AMENITIES SECTION */}
      <div className="bg-[#fffaf0] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-4xl font-bold leading-tight mb-6">
                Reliable, Affordable, <br />
                and <span className="text-orange-600">Packed with Amenities!</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Looking for the perfect place to stay? We've been providing top-notch accommodation services since 2015! 
                As one of the leading providers of Paying Guest (PG) services, we are committed to offering a comfortable, 
                secure, and affordable living experience.
              </p>
            </div>

            <div className="md:col-span-3 flex justify-center">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <img src="/images/banner/pg-banner1.jpg" alt="PG Room" className="w-full h-full object-cover rounded-full shadow-2xl border-[12px] border-white" />
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-2xl font-semibold mb-8">
                Enjoy a hassle-free stay with our premium facilities, including:
              </h3>

              <div className="relative overflow-hidden h-52">
                <div 
                  className="flex gap-6 absolute w-full transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
                >
                  {amenities.map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl shadow min-w-[33.33%] text-center flex-shrink-0">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <p className="font-semibold text-lg">{item.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-10 text-gray-600 text-center text-lg">
                Experience quality living at budget-friendly prices—because your comfort is our priority!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED PG CARDS */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Unmatched Amenities for a <span className="text-orange-600">Comfortable Stay!</span>
          </h2>
          <p className="text-center text-gray-600 mb-12">Explore our premium PG options</p>

          <div className="relative overflow-hidden">
            <div 
              className="flex gap-8 transition-transform duration-700"
              style={{ transform: `translateX(-${currentIndex * 33}%)` }}
            >
              {properties.concat(properties).map((property, index) => (
                <div key={index} className="min-w-[32%] bg-white border rounded-3xl overflow-hidden shadow hover:shadow-xl transition">
                  <img src={property.image} alt={property.title} className="w-full h-56 object-cover" />
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-lg line-clamp-2">{property.title}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${property.gender === 'boys' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>
                        {property.gender.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">{property.location}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {property.amenities.slice(0,3).map((a,i) => (
                        <span key={i} className="text-xs bg-gray-100 px-3 py-1 rounded-full">{a}</span>
                      ))}
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-2xl font-bold text-orange-600">₹{Math.min(...Object.values(property.price))}</p>
                        <p className="text-xs text-gray-500">Starting from</p>
                      </div>
                      <Link to={`/house/${property.id}`} className="bg-orange-600 text-white px-6 py-3 rounded-2xl text-sm font-medium hover:bg-orange-700">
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

      {/* WHY CHOOSE PGNOW */}
      <div className="bg-[#e6f3ff] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-bold mb-4">Why Choose <span className="text-orange-600">PGNOW?</span></h2>
              <p className="text-gray-600 leading-relaxed">
                At PGNOW, we go beyond just accommodation—we offer a home away from home! 
                Our secure, fully furnished rooms come with top-notch amenities.
              </p>
              <Link to="/infrastructure" className="text-orange-600 font-medium mt-6 inline-block hover:underline">
                Read More →
              </Link>
            </div>

            <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: "❄️", title: "Air Conditioner" },
                { icon: "🛏️", title: "Extra Bed" },
                { icon: "📺", title: "Flat TV" },
                { icon: "🛁", title: "Hot & Cold Water" },
                { icon: "📶", title: "InterCom" },
                { icon: "🌐", title: "Free WiFi" },
                { icon: "🏠", title: "Balcony" },
              ].map((item, index) => (
                <div key={index} className="group bg-white hover:bg-blue-600 hover:text-white p-6 rounded-2xl shadow transition-all duration-300 flex flex-col items-center text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <p className="font-semibold text-lg">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Hear from <span className="text-orange-600">Our Happy Tenants!</span>
          </h2>
          <p className="text-center text-gray-600 mb-12">Real stories from real residents</p>

          <div className="relative overflow-hidden">
            <div 
              className="flex gap-80 transition-transform duration-700"
              style={{ transform: `translateX(-${currentIndex * 33}%)` }}
            >
              {[
               {
                  name: "Anuj",
                  role: "For Student • Boys",
                  image: "https://randomuser.me/api/portraits/men/32.jpg",
                  text: "PG Now offers the best accommodation near Amity University. The premises are well-maintained, the staff is courteous.",
                  bg: "bg-blue-100"
                },
                {
                  name: "Abhishek Kumar",
                  role: "For Working professional",
                  image: "https://randomuser.me/api/portraits/men/45.jpg",
                  text: "PG provides all the necessary infrastructure for living. Good connectivity from workstation. Good security. 24*7 power backup & wifi connectivity.",
                  bg: "bg-amber-100"
                },
                {
                  name: "Ruchi Sharma",
                  role: "For Student • Girls",
                  image: "https://randomuser.me/api/portraits/women/44.jpg",
                  text: "Good experience staying in Sunshine Home Plus PG. It is affordable and the management family has very good manners and very homely.",
                  bg: "bg-pink-100"
                },
                {
                  name: "Vishon Shahi",
                  role: "For Working professional",
                  image: "https://randomuser.me/api/portraits/men/67.jpg",
                  text: "This PG is the best PG near Amity. Well-maintained staff and very good and hygienic food loved it. Fully recommended.",
                  bg: "bg-sky-100"
                },
                {
                  name: "Priya Mehta",
                  role: "For Student • Girls",
                  image: "https://randomuser.me/api/portraits/women/65.jpg",
                  text: "The rooms are spacious and clean. The food is tasty and the WiFi speed is excellent. I feel safe and comfortable here.",
                  bg: "bg-rose-100"
                },
              ].map((t, i) => (
                <div key={i} className={`min-w-[32%] ${t.bg} rounded-3xl p-8 shadow hover:shadow-2xl transition-all`}>
                  <img src={t.image} alt={t.name} className="w-24 h-24 rounded-2xl mx-auto mb-6 object-cover border-4 border-white" />
                  <p className="italic text-center mb-6">"{t.text}"</p>
                  <div className="text-center">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-[#f8fafc] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">
              Noida's Top-Rated <span className="bg-blue-600 text-white px-4 py-1 rounded-xl">PGNOW</span> Spaces for You
            </h2>
          </div>

          <div className="bg-white rounded-3xl py-12 px-10 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2" id="count1">0</div>
              <p className="text-gray-600">PGNOW Livings</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2" id="count2">0</div>
              <p className="text-gray-600">PGNOW Beds</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2" id="count3">0</div>
              <p className="text-gray-600">Delighted Customers</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2" id="count4">0</div>
              <p className="text-gray-600">Since</p>
            </div>
          </div>
        </div>
      </div>
            {/* DEALS & OFFERS SECTION - Video jaisa */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-orange-600 font-medium">Exclusive</span>
              <h2 className="text-4xl font-bold">Deals & Offers</h2>
            </div>
            <Link to="/contact" className="text-orange-600 font-medium hover:underline flex items-center gap-2">
              View All Offers →
            </Link>
          </div>

          <div className="relative overflow-hidden">
            <div 
              className="flex gap-100 transition-transform duration-700"
              style={{ transform: `translateX(-${currentIndex * 25}%)` }}
            >
              {/* Card 1 - Announcement */}
              <div className="min-w-[24%] bg-blue-50 rounded-3xl overflow-hidden shadow hover:shadow-2xl transition">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a9c?w=600" alt="Announcement" className="w-full h-52 object-cover" />
                <div className="p-6">
                  <div className="bg-black text-white text-xs px-3 py-1 inline-block rounded mb-3">FREE SHIFTING</div>
                  <h3 className="font-bold text-xl mb-2">ANNOUNCEMENT</h3>
                  <p className="text-sm text-gray-600">Book a room with us now. We will move your luggage from your old residence - FOR FREE!</p>
                </div>
              </div>

              {/* Card 2 - Refer & Earn */}
              <div className="min-w-[24%] bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-3xl overflow-hidden shadow hover:shadow-2xl transition p-6 flex flex-col">
                <div className="flex-1">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" alt="Gentleman" className="w-28 h-28 mx-auto rounded-full border-4 border-white mb-4" />
                  <h3 className="text-center font-bold text-xl">Gentlemen</h3>
                  <p className="text-center text-sm mt-1">Time For Referral Bonanza</p>
                </div>
                <div className="text-center mt-6 text-xs bg-white/20 py-2 rounded-2xl">
                  Refer & Earn up to ₹2500
                </div>
              </div>

              {/* Card 3 - First Month Free */}
              <div className="min-w-[24%] bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-3xl p-8 shadow hover:shadow-2xl transition flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold leading-tight">GET FIRST<br />MONTH STAY<br />COMPLETELY<br />FREE.</h3>
              </div>

              {/* Card 4 - Crazy Discount */}
              <div className="min-w-[24%] bg-gray-900 text-white rounded-3xl overflow-hidden shadow hover:shadow-2xl transition">
                <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Room" className="w-full h-52 object-cover" />
                <div className="p-6">
                  <div className="uppercase text-xs tracking-widest mb-2">2 Months</div>
                  <h3 className="text-2xl font-bold">Free Stay</h3>
                  <p className="text-sm mt-4">Crazy Discount!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}