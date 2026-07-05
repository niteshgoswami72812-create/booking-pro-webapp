import { useNavigate } from "react-router-dom";

function Home() {
  let navigate = useNavigate();

  function goBooking() {
    navigate("/booking");
  }

  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-6">
        <div className="max-w-5xl text-center">
          <span className="inline-block px-5 py-2 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-300 mb-6">
            Premium Travel Experience
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Luxury Travel & <span className="text-cyan-400">Booking Experience</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mt-8 max-w-3xl mx-auto leading-8">
            Discover premium travel packages designed for comfort, luxury and
            unforgettable memories. Experience world-class destinations with
            exclusive services and exceptional hospitality.
          </p>
          <button
            onClick={goBooking}
            className="mt-10 px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold shadow-xl hover:scale-105 transition-all duration-300"
          >
            Book Now
          </button>
        </div>
      </section>

      <section className="bg-slate-950 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white">Choose Your Package</h2>
            <p className="text-gray-400 mt-4 text-lg">
              Select a package that best suits your travel style.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Silver Package */}
            <div
              onClick={goBooking}
              className="cursor-pointer bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
            >
              <h2 className="text-3xl font-bold text-gray-200">Silver Package</h2>
              <h3 className="text-5xl font-bold text-white mt-6">₹10,000</h3>
              <ul className="mt-8 space-y-4 text-gray-300">
                <li>✔ Standard Stay</li>
                <li>✔ Free Breakfast</li>
                <li>✔ Local Transport</li>
              </ul>
              <button className="w-full mt-10 py-3 rounded-xl bg-gray-700 text-white font-semibold hover:bg-gray-600 transition">
                Select Plan
              </button>
            </div>

            {/* Gold Package */}
            <div
              onClick={goBooking}
              className="relative cursor-pointer bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-400 rounded-3xl p-8 scale-105 shadow-2xl"
            >
              <span className="absolute top-4 right-4 px-4 py-1 rounded-full bg-yellow-400 text-black text-sm font-bold">
                Most Popular
              </span>
              <h2 className="text-3xl font-bold text-yellow-300">Gold Package</h2>
              <h3 className="text-5xl font-bold text-white mt-6">₹25,000</h3>
              <ul className="mt-8 space-y-4 text-gray-200">
                <li>✔ Luxury Hotel</li>
                <li>✔ All Meals Included</li>
                <li>✔ Airport Pickup</li>
              </ul>
              <button className="w-full mt-10 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold shadow-lg hover:scale-105 transition">
                Select Plan
              </button>
            </div>

            {/* Diamond Package */}
            <div
              onClick={goBooking}
              className="cursor-pointer bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500 rounded-3xl p-8 hover:-translate-y-3 hover:shadow-cyan-500/30 hover:shadow-2xl transition-all duration-300"
            >
              <h2 className="text-3xl font-bold text-cyan-300">Diamond Package</h2>
              <h3 className="text-5xl font-bold text-white mt-6">₹50,000</h3>
              <ul className="mt-8 space-y-4 text-gray-200">
                <li>✔ 5 Star Resort</li>
                <li>✔ VIP Services</li>
                <li>✔ Private Transport</li>
              </ul>
              <button className="w-full mt-10 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:scale-105 transition">
                Select Plan
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;