import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    aadhar: "",
    pan: "",
    mobile: "",
  });

  const [loading, setLoading] = useState(false);

  function handleInput(e) {
    const { name, value } = e.target;

    setData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleBooking(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/bookings", data);

      alert("Booking successfully submitted");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Booking submit नहीं हुई। JSON Server check करें।");
    } finally {
      setLoading(false);
    }
  }

  function cancelBooking() {
    setData({
      name: "",
      aadhar: "",
      pan: "",
      mobile: "",
    });

    navigate("/");
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900">
      <div className="w-full max-w-lg">
        <form
          onSubmit={handleBooking}
          className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center w-20 h-20 mx-auto text-4xl rounded-full shadow-lg bg-cyan-500">
              📋
            </div>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Booking Form
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block mb-2 text-gray-200">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={data.name}
                placeholder="Enter name"
                onChange={handleInput}
                required
                className="w-full px-4 py-3 text-white transition border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-200">
                Aadhaar Number
              </label>

              <input
                type="text"
                name="aadhar"
                value={data.aadhar}
                placeholder="Enter 12-digit Aadhaar"
                onChange={handleInput}
                required
                minLength={12}
                maxLength={12}
                pattern="[0-9]{12}"
                inputMode="numeric"
                className="w-full px-4 py-3 text-white transition border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-200">
                PAN Number
              </label>

              <input
                type="text"
                name="pan"
                value={data.pan}
                placeholder="Enter PAN"
                onChange={handleInput}
                required
                minLength={10}
                maxLength={10}
                className="w-full px-4 py-3 text-white uppercase transition border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-200">
                Mobile Number
              </label>

              <input
                type="tel"
                name="mobile"
                value={data.mobile}
                placeholder="Enter 10-digit mobile number"
                onChange={handleInput}
                required
                minLength={10}
                maxLength={10}
                pattern="[0-9]{10}"
                inputMode="numeric"
                className="w-full px-4 py-3 text-white transition border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-lg font-semibold text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Booking"}
            </button>

            <button
              type="button"
              onClick={cancelBooking}
              disabled={loading}
              className="w-full py-3 text-lg font-semibold text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-red-500 to-pink-600 rounded-xl hover:scale-105 disabled:opacity-60"
            >
              Cancel Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Booking;