import { useState } from 'react';
import { Link } from 'react-router-dom';

const mediaTabs = ['Photos', 'Videos', 'Blogs'];

const photos = [
  { id: 1, src: "/images/banner/pg-banner1.jpg", title: "PN001-Sunshine Homes", desc: "Exterior View" },
  { id: 2, src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", title: "PN002-Sunshine Plus", desc: "Bedroom" },
  { id: 3, src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600", title: "PN003-The Roof", desc: "Common Area" },
  { id: 4, src: "https://images.unsplash.com/photo-1618776184030-9d8a9d2c3b0e?w=600", title: "PN004-TCH", desc: "Room View" },
  { id: 5, src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600", title: "PN005-TCH Girls", desc: "Interior" },
  { id: 6, src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", title: "PN006-Shree PG", desc: "Dining Area" },
];

const videos = [
  { id: 1, thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34b4?w=600", title: "PG02 Now India H", link: "https://youtube.com" },
  { id: 2, thumbnail: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", title: "Reels2.3", link: "https://youtube.com" },
  { id: 3, thumbnail: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600", title: "PG02", link: "https://youtube.com" },
  { id: 4, thumbnail: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600", title: "Reels2 2nd", link: "https://youtube.com" },
];

const blogs = [
  { id: 1, title: "PN001", date: "June 13, 2022", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", desc: "PGs are a cost-effective way to stay..." },
  { id: 2, title: "PN002", date: "June 13, 2022", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600", desc: "PGs are a cost-effective way to stay..." },
  { id: 3, title: "PN003", date: "June 13, 2022", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600", desc: "PGs are a cost-effective way to stay..." },
];

export default function Media() {
  const [activeTab, setActiveTab] = useState('Photos');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="h-[420px] bg-cover bg-center relative" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200")' }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-8 left-8">
          <img src="/images/logo.png" alt="PGNOW" className="h-12" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-center mb-8">Our Media</h1>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="bg-gray-100 rounded-3xl p-1 flex">
              {mediaTabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-10 py-3 rounded-3xl font-medium transition-all ${activeTab === tab ? 'bg-blue-600 text-white' : 'hover:bg-white'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'Photos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map(photo => (
                <div key={photo.id} className="group rounded-3xl overflow-hidden shadow hover:shadow-2xl transition">
                  <img src={photo.src} alt={photo.title} className="w-full h-64 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold">{photo.title}</h3>
                    <p className="text-sm text-gray-500">{photo.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map(video => (
                <a key={video.id} href={video.link} target="_blank" className="group block rounded-3xl overflow-hidden shadow hover:shadow-2xl transition">
                  <div className="relative">
                    <img src={video.thumbnail} alt={video.title} className="w-full h-64 object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white text-4xl">▶</div>
                    </div>
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="font-semibold">{video.title}</h3>
                    <p className="text-sm text-red-600">Watch on YouTube</p>
                  </div>
                </a>
              ))}
            </div>
          )}

          {activeTab === 'Blogs' && (
            <div className="space-y-8">
              {blogs.map(blog => (
                <div key={blog.id} className="flex flex-col md:flex-row gap-8 bg-white border rounded-3xl overflow-hidden">
                  <img src={blog.img} alt={blog.title} className="md:w-1/3 h-64 object-cover" />
                  <div className="p-8 flex-1">
                    <p className="text-xs text-gray-500">{blog.date}</p>
                    <h3 className="text-2xl font-bold mt-2">{blog.title}</h3>
                    <p className="mt-4 text-gray-600">{blog.desc}</p>
                    <div className="flex gap-4 mt-6">
                      <span>📘</span>
                      <span>📘</span>
                      <span>📘</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}