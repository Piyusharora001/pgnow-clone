import { useParams, Link } from 'react-router-dom';
import { properties } from '../data/properties';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return <div className="text-center py-20">PG Not Found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/listings" className="text-orange-600 mb-8 inline-block hover:underline">
        ← Back to Listings
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full rounded-3xl shadow-xl"
          />
          {/* More images can be added later */}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
          <p className="text-gray-600 text-lg">{property.location}</p>

          <div className="mt-8">
            <h3 className="text-2xl font-semibold mb-4">Pricing</h3>
            <div className="space-y-3">
              {Object.entries(property.price).map(([type, price]) => (
                <div key={type} className="flex justify-between bg-gray-50 p-4 rounded-2xl">
                  <span className="capitalize">{type} Sharing</span>
                  <span className="font-bold text-xl">₹{price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-semibold mb-4">Amenities</h3>
            <div className="flex flex-wrap gap-3">
              {property.amenities.map((amenity, index) => (
                <span key={index} className="bg-green-100 text-green-700 px-5 py-2 rounded-2xl">
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <button className="mt-12 w-full bg-green-600 text-white py-5 rounded-2xl text-xl font-semibold hover:bg-green-700">
            Book Now / Inquiry on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}