import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: '',
    locality: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    // Reset form
    setFormData({ name: '', phone: '', email: '', state: '', locality: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-400 to-blue-300 pt-20 pb-12 text-center">
        <h1 className="text-white text-4xl font-bold mb-2">CONTACT US</h1>
        <p className="text-white text-2xl">FEEL FREE TO SEND ENQUIRY</p>
        
        <div className="flex justify-center mt-8">
          <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold text-lg">
            View Rooms ⚡
          </button>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Address */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start gap-3">
              <div className="text-2xl">📍</div>
              <div>
                <p className="font-semibold">Address :</p>
                <p className="text-sm text-gray-600 mt-1">
                  Sunshine Homes VIII. Raipur, Opp. Gate No. 2 Amity University Sector - 126, Noida 201304
                </p>
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start gap-3">
              <div className="text-2xl">📞</div>
              <div>
                <p className="font-semibold">Mobile No :</p>
                <p className="text-sm text-gray-600 mt-1">+91-8130238788</p>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start gap-3">
              <div className="text-2xl">✉️</div>
              <div>
                <p className="font-semibold">Email Id :</p>
                <p className="text-sm text-gray-600 mt-1">info@pgnow.co.in</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
        {/* Map Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Location</h2>
          <div className="border rounded-3xl overflow-hidden shadow">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.5!2d77.5!3d28.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5c!2sAmity+University!5e0!3m2!1sen!2sin!4v1720000000000" 
              width="100%" 
              height="420" 
              style={{ border: 0 }} 
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Contact Form</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                name="name" 
                placeholder="Name" 
                value={formData.name}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500" 
                required 
              />
              <input 
                type="tel" 
                name="phone" 
                placeholder="Phone Number" 
                value={formData.phone}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500" 
                required 
              />
            </div>

            <input 
              type="email" 
              name="email" 
              placeholder="Email Id" 
              value={formData.email}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:border-blue-500" 
              required 
            />

            <div className="grid grid-cols-2 gap-4">
              <select 
                name="state" 
                value={formData.state}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
              >
                <option value="">Select State</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
              </select>
              <select 
                name="locality" 
                value={formData.locality}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
              >
                <option value="">Select Locality</option>
                <option value="Sector 126">Sector 126 Noida</option>
              </select>
            </div>

            <textarea 
              name="message" 
              placeholder="Message" 
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:border-blue-500"
            ></textarea>

            <button 
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-semibold w-full"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}