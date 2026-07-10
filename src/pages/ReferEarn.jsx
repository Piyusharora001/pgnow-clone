export default function ReferEarn() {
  return (
    <div className="min-h-screen bg-[#f0f8ff] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src="/images/logo.png" alt="PGNOW" className="h-12" />
        </div>

        {/* Cartoon Character - Your Local Image */}
        <div className="flex justify-center mb-6">
          <img 
            src="/images/referal.jpg" 
            alt="Gentleman" 
            className="w-64 h-auto drop-shadow-2xl"
          />
        </div>

        {/* Title */}
        <div className="mb-8">
          <div className="inline-block bg-gradient-to-r from-orange-400 to-amber-500 text-white px-10 py-2 rounded-full font-bold text-xl tracking-wider">
            Gentlemen
          </div>
          <p className="text-2xl font-semibold mt-3">Time For Referral Bonanza</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
            TIME FOR REFERRAL BONANZA
          </h1>
          <p className="text-orange-600 font-semibold text-xl mt-2">REFER - AND - EARN</p>
        </div>

        {/* Referral Tiers */}
        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-12">
          {[
            "1 - 4 REFERRALS 1000/REF",
            "5 - 7 REFERRALS 1500/REF",
            "8 - 10 REFERRALS 2000/REF",
            "11 - 15 REFERRALS 2500/REF",
            "16 - 24 REFERRALS 3000/REF",
            "25+ REFERRALS 1 LAKH CASH",
          ].map((tier, index) => (
            <div 
              key={index}
              className="bg-[#e0f0ff] hover:bg-[#c0e0ff] transition-all px-6 py-4 rounded-2xl text-lg font-semibold text-gray-800 border border-blue-200"
            >
              {tier}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="flex justify-center">
          <div className="bg-yellow-400 hover:bg-yellow-500 transition-all rounded-full px-10 py-5 text-xl font-bold flex items-center gap-4 shadow-xl cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl">📞</div>
            <div>
              <p className="text-sm uppercase tracking-widest">Call Us Now</p>
              <p className="text-2xl">+91-9599373207</p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-gray-600">Share this offer with your friends and earn big!</p>
      </div>
    </div>
  );
}