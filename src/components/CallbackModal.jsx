import { useState, useEffect } from 'react';

export default function CallbackModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ phone: '' });

  useEffect(() => {
    // Show modal after 2.5 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.phone) {
      alert(`✅ Callback request sent for ${formData.phone}\nWe will call you shortly!`);
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b">
          <h2 className="text-2xl font-bold">Request a Callback</h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-3xl text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <label className="block text-sm text-gray-600 mb-2">Mobile Number</label>
              <div className="flex border rounded-2xl overflow-hidden">
                <div className="bg-gray-100 px-5 flex items-center text-xl border-r">
                  🇮🇳 +91
                </div>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  className="flex-1 px-6 py-5 outline-none text-lg"
                  value={formData.phone}
                  onChange={(e) => setFormData({ phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl text-xl font-semibold transition"
            >
              Call Back
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-6">
            Our team will call you within 5 minutes
          </p>
        </div>
      </div>
    </div>
  );
}