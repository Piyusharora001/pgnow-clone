import { Link } from 'react-router-dom';

export default function PGCard({ property }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Gender Badge */}
        <div className="absolute top-4 right-4 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold shadow">
          {property.gender === 'boys' ? '👦 Boys' : '👧 Girls'}
        </div>

        {/* Rating */}
        <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
          ⭐ {property.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-1 line-clamp-2">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{property.location}</p>

        {/* Pricing */}
        <div className="mb-5">
          <p className="text-3xl font-bold text-orange-600">
            ₹{Math.min(...Object.values(property.price))}
          </p>
          <p className="text-xs text-gray-500">Starting from (per month)</p>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-6">
          {property.amenities.slice(0, 4).map((amenity, i) => (
            <span 
              key={i} 
              className="text-xs bg-gray-100 text-gray-700 px-4 py-1.5 rounded-2xl"
            >
              {amenity}
            </span>
          ))}
        </div>

        {/* Button */}
        <Link 
          to={`/house/${property.id}`}
          className="block w-full text-center bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-medium transition"
        >
          View Details & Book
        </Link>
      </div>
    </div>
  );
}