import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Booking() {
  let nav = useNavigate();
  let [data, setData] = useState({
    name: "",
    aadhar: "",
    pan: "",
    mobile: "",
  });

  function handleInput(e) {
    let name = e.target.name;
    let value = e.target.value;
    
    
    let tempObject = {
      name: data.name,
      aadhar: data.aadhar,
      pan: data.pan,
      mobile: data.mobile
    };
    
    tempObject[name] = value;
    setData(tempObject);
  }

  function handleBooking(e) {
    e.preventDefault();
    
    axios.post("http://localhost:3000/bookings", data)
      .then(function (res) {
        nav("/payment");
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  function discardBooking() {
    axios.get("http://localhost:3000/bookings")
      .then(function (res) {
        let allBookings = res.data;
        let lastItem = allBookings[allBookings.length - 1];

        if (lastItem) {
          let deleteUrl = "http://localhost:3000/bookings/" + lastItem.id;
          axios.delete(deleteUrl)
            .then(function () {
              alert("Booking Cancelled");
            })
            .catch(function (err) {
              console.log(err);
            });
        }
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900">
      <div className="w-full max-w-lg">
        <form onSubmit={handleBooking} className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center w-20 h-20 mx-auto text-4xl bg-cyan-500 rounded-full shadow-lg">📋</div>
            <h2 className="mt-4 text-4xl font-bold text-white">Booking Form</h2>
          </div>

          <div className="space-y-5">

            <div>
              <label className="block mb-2 text-gray-200">Full Name</label>
              <input type="text" name="name" placeholder="Enter name" onChange={handleInput} className="w-full px-4 py-3 text-white border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition" />
            </div>
            
            <div>
              <label className="block mb-2 text-gray-200">Aadhaar Number</label>
              <input type="text" name="aadhar" placeholder="Enter [Aadhaar Redacted]" onChange={handleInput} className="w-full px-4 py-3 text-white border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition" />
            </div>

            <div>
              <label className="block mb-2 text-gray-200">PAN Number</label>
              <input type="text" name="pan" placeholder="Enter PAN" onChange={handleInput} className="w-full px-4 py-3 text-white border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition" />
            </div>

            <div>
              <label className="block mb-2 text-gray-200">Mobile Number</label>
              <input type="text" name="mobile" placeholder="Enter mobile" onChange={handleInput} className="w-full px-4 py-3 text-white border outline-none bg-white/20 rounded-xl border-white/20 placeholder-gray-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition" />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button type="submit" className="w-full py-3 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl hover:scale-105 shadow-lg">
              Submit Booking
            </button>
            <button type="button" onClick={discardBooking} className="w-full py-3 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl hover:scale-105 shadow-lg">
              Cancel Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Booking;