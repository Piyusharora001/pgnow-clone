import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-white border-t pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10">
          
          {/* Logo + About */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/images/logo.png" 
                alt="PGNOW Logo" 
                className="h-14 w-auto"
              />
            </div>
            <p className="text-gray-600 leading-relaxed text-sm">
              At PGNOW, we take pride in being one of the leading providers of premium Paying Guest (PG) accommodations. 
              Since our inception, we have been committed to offering safe, comfortable, and affordable living spaces with top-tier facilities.
            </p>
            <Link to="/about" className="text-orange-600 font-medium mt-4 inline-block hover:underline">
              Read More →
            </Link>
          </div>

          {/* Important Links */}
          <div className="md:col-span-2">
            <h3 className="font-semibold text-lg mb-6">Important Links</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link to="/about" className="hover:text-orange-600">→ About Us</Link></li>
              <li><Link to="/foodmenu" className="hover:text-orange-600">→ Food Menu</Link></li>
              <li><Link to="/infrastructure" className="hover:text-orange-600">→ Infrastructure</Link></li>
              <li><Link to="/media" className="hover:text-orange-600">→ Our Media</Link></li>
              <li><Link to="/contact" className="hover:text-orange-600">→ Contact Us</Link></li>
              <li><Link to="/refer" className="hover:text-orange-600">→ Refer and Earn</Link></li>
            </ul>
          </div>

          {/* Our Livings */}
          <div className="md:col-span-3">
            <h3 className="font-semibold text-lg mb-6">Our Livings</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/house/1" className="hover:text-orange-600">→ PN001-Sunshine Homes</Link></li>
              <li><Link to="/house/2" className="hover:text-orange-600">→ PN002-Sunshine Plus</Link></li>
              <li><Link to="/house/3" className="hover:text-orange-600">→ PN003-The Roof</Link></li>
            </ul>
          </div>

          {/* Contact + Newsletter + Social */}
          <div className="md:col-span-3">
            <h3 className="font-semibold text-lg mb-6">For more information About Rooms</h3>
            
            <div className="flex gap-2 mb-8">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 border border-gray-300 rounded-2xl px-5 py-3 focus:outline-none focus:border-orange-500 text-sm"
              />
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 rounded-2xl font-medium text-sm">
                Subscribe
              </button>
            </div>

            <div className="space-y-4 text-sm text-gray-600 mb-8">
              <div>📞 +91 8130238788</div>
              <div>✉️ info@pgnow.co.in</div>
              <div>
                Sunshine Homes, Village Raipur,<br />
                Opp Gate No. 2 Amity University,<br />
                Sector 126, Noida - 201304
              </div>
            </div>

            {/* Social Icons - Black Circle Style (Exact as original) */}
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:scale-110 transition">
                <FaInstagram size={22} className="text-white" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:scale-110 transition">
                <FaFacebookF size={22} className="text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:scale-110 transition">
                <FaLinkedinIn size={22} className="text-white" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:scale-110 transition">
                <FaXTwitter size={22} className="text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-16 pt-8 text-center text-xs text-gray-500">
          © 2026 PGNOW piyush. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}