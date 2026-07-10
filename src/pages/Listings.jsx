import { useState } from 'react';
import PGCard from '../components/PGCard';
import { properties } from '../data/properties';

export default function Listings() {
  const [gender, setGender] = useState('all');
  const [search, setSearch] = useState('');

  const filteredProperties = properties.filter(property => {
    const matchesGender = gender === 'all' || property.gender === gender;
    const matchesSearch = property.title.toLowerCase().includes(search.toLowerCase()) ||
                          property.location.toLowerCase().includes(search.toLowerCase());
    return matchesGender && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">Find Your PG</h1>
      <p className="text-center text-gray-600 mb-10">Near Amity University Noida</p>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <input
          type="text"
          placeholder="Search by name or location..."
          className="flex-1 px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-orange-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3">
          <button 
            onClick={() => setGender('all')}
            className={`px-6 py-4 rounded-2xl font-medium ${gender === 'all' ? 'bg-orange-600 text-white' : 'bg-gray-100'}`}
          >
            All
          </button>
          <button 
            onClick={() => setGender('boys')}
            className={`px-6 py-4 rounded-2xl font-medium ${gender === 'boys' ? 'bg-orange-600 text-white' : 'bg-gray-100'}`}
          >
            Boys
          </button>
          <button 
            onClick={() => setGender('girls')}
            className={`px-6 py-4 rounded-2xl font-medium ${gender === 'girls' ? 'bg-orange-600 text-white' : 'bg-gray-100'}`}
          >
            Girls
          </button>
        </div>
      </div>

      {/* PG Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map(property => (
          <PGCard key={property.id} property={property} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <p className="text-center text-xl py-20 text-gray-500">No PG found. Try different filter.</p>
      )}
    </div>
  );
}