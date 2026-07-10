export default function About() {
  const services = [
    { icon: "❄️", title: "Air-conditioned rooms for ultimate comfort" },
    { icon: "📶", title: "Unlimited high-speed WiFi to keep you connected" },
    { icon: "💧", title: "Purified R.O. drinking water for your health and well-being" },
    { icon: "🛏️", title: "Essential furnishings – Fan, Lights, Bed, Cupboard, Curtains, Mug, and Bucket" },
    { icon: "📹", title: "24x7 security with CCTV surveillance and trained security guards" },
    { icon: "🍛", title: "Delicious homely meals served fresh every day" },
    { icon: "🔧", title: "Professional maintenance for a hassle-free stay" },
    { icon: "🌳", title: "Spacious common areas for relaxation and socializing" },
    { icon: "🎾", title: "Recreational zone with Table Tennis and entertainment facilities" },
    { icon: "🔌", title: "24-hour power backup so you're never in the dark" },
    { icon: "❄️", title: "Geyser (seasonal) to keep you warm during winters" },
    { icon: "🍽️", title: "On-site cafeteria for a convenient dining experience" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-100 to-white pt-24 pb-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-blue-600 text-4xl font-bold tracking-wider">ABOUT US</h1>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            MOST SECURE &amp; COMFORTABLE<br />
            <span className="text-orange-500">PG ACCOMMODATIONS</span>
          </h2>

          <div className="flex justify-center mt-10">
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-2xl flex items-center gap-3 text-lg font-semibold transition">
              View Rooms ⚡
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-1/4 text-4xl">👇</div>
      </div>

      {/* About Content + Images */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-3xl font-bold">About Our</h3>
            <div className="bg-blue-600 text-white px-6 py-2 rounded-2xl font-bold flex items-center gap-2">
              PGNOW <span className="text-yellow-400">⚡</span>
            </div>
          </div>
          
          <p className="text-gray-600 leading-relaxed text-lg">
            At PGNOW, we take pride in being one of the leading providers of premium Paying Guest (PG) accommodations. 
            Our mission is to offer a safe, secure, and homely living experience with top-tier amenities and professional services.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" 
              alt="PG Living" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl mt-12">
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600" 
              alt="Student" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </div>

      {/* Why Choose PGNOW Section */}
      <div className="bg-[#f8fafc] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Why Choose PGNOW?</h2>
            <p className="text-orange-600 font-semibold mt-2">Quality Services</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition-all hover:-translate-y-1 flex gap-4"
              >
                <div className="text-4xl">{service.icon}</div>
                <p className="font-medium leading-tight">{service.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Vision Value */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        <div className="bg-blue-50 p-8 rounded-3xl">
          <h3 className="text-2xl font-bold mb-4 text-blue-700">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            At PGNOW, our mission is simple yet unique — to provide guests with a comfortable, 
            home-like PG experience tailored to their needs while ensuring homeowners find the perfect tenants.
          </p>
        </div>

        <div className="bg-amber-50 p-8 rounded-3xl">
          <h3 className="text-2xl font-bold mb-4 text-amber-700">Our Vision</h3>
          <p className="text-gray-600 leading-relaxed">
            We believe in a smart, hassle-free way to connect homeowners and guests. 
            Our approach includes comprehensive verification, real-time database, and seamless matching.
          </p>
        </div>

        <div className="bg-emerald-50 p-8 rounded-3xl">
          <h3 className="text-2xl font-bold mb-4 text-emerald-700">Our Value</h3>
          <p className="text-gray-600 leading-relaxed">
            At PGNOW, we prioritize safety, quality, and reliability in every listing. 
            Our commitment is to create a trusted PG ecosystem where everyone feels at home.
          </p>
        </div>
      </div>
    </div>
  );
}