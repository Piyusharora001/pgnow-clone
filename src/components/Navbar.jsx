import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo - Your Image */}
          <Link to="/" className="flex items-center">
            <img 
              src="/images/logo.png" 
              alt="PGNow Logo" 
              className="h-14 w-auto"
            />
          </Link>

          {/* Contact Info */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="tel:+918130238788" className="flex items-center gap-2">📞 +91 8130238788</a>
            <a href="mailto:info@pgnow.co.in" className="flex items-center gap-2">✉️ info@pgnow.co.in</a>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-base font-medium">
            <Link to="/" className="hover:text-orange-600">Home</Link>
            <Link to="/listings" className="hover:text-orange-600">Our Livings</Link>

            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1 hover:text-orange-600"
              >
                Know More ▼
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-3 bg-white shadow-xl rounded-2xl py-5 px-8 w-64 border z-50">
                  <Link to="/about" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>About Us</Link>
                  <Link to="/infrastructure" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>Infrastructure</Link>
                  <Link to="/foodmenu" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>Food Menu</Link>
                  <Link to="/media" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>Our Media</Link>
                  <Link to="/contact" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>Contact Us</Link>
                  <Link to="/refer" className="block py-3 hover:text-orange-600" onClick={() => setShowDropdown(false)}>Refer and Earn</Link>
                </div>
              )}
            </div>

            {/* <Link to="/contact" className="bg-orange-600 text-white px-8 py-3 rounded-full hover:bg-orange-700">
              Contact Us
            </Link> */}
          </div>
        </div>
      </div>
    </nav>
  );
}