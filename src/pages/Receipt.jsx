import { useEffect, useState } from "react";
import axios from "axios";

function Receipt() {
  let [data, setData] = useState([]);

  useEffect(function () {
    axios
      .get("http://localhost:3000/bookings")
      .then(function (res) {
        setData(res.data);
      });
  }, []);

  function printReceipt() {
    window.print();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8">
          
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-500 flex items-center justify-center text-4xl shadow-lg">
              ✅
            </div>
            <h1 className="text-4xl font-bold text-white mt-5">Booking Receipt</h1>
            <p className="text-green-400 text-lg mt-3">Payment Successful</p>
          </div>

          {/* List all bookings */}
          {data.map(function (item) {
            return (
              <div key={item.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <div className="space-y-4">
                  
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-gray-300">Customer Name</span>
                    <strong className="text-white">{item.name}</strong>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-gray-300">Aadhaar Number</span>
                    <strong className="text-white">[Aadhaar Redacted]</strong>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-gray-300">PAN Number</span>
                    <strong className="text-white">{item.pan}</strong>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-gray-300">Mobile Number</span>
                    <strong className="text-white">{item.mobile}</strong>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-300">Booking Status</span>
                    <strong className="text-green-400">Confirmed</strong>
                  </div>

                </div>
              </div>
            );
          })}

          <div className="border-t border-white/10 pt-6">
            <button
              onClick={printReceipt}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
            >
              Print Receipt
            </button>
            <p className="text-center text-gray-400 text-sm mt-5">
              Thank you for choosing BookingPro. Your booking has been successfully confirmed.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Receipt;