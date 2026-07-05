import axios from "axios";
import { useNavigate } from "react-router-dom";

function Payment() {
  let navigate = useNavigate();

  function completePayment() {
    navigate("/receipt");
  }

  function cancelBooking() {
    axios.get("http://localhost:3000/bookings")
      .then(function (res) {
        let allBookings = res.data;
        let lastIndex = allBookings.length - 1;
        let lastBooking = allBookings[lastIndex];

        if (lastBooking) {
          axios.delete("http://localhost:3000/bookings/" + lastBooking.id)
            .then(function () {
              alert("Booking Cancelled");
              navigate("/booking");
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8">
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-cyan-500 flex items-center justify-center text-4xl shadow-lg">
              💳
            </div>
            <h2 className="text-4xl font-bold text-white mt-5">Secure Payment</h2>
            <p className="text-gray-300 mt-3 leading-7">
              Scan the QR code below and complete your booking payment securely.
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <div className="bg-white p-4 rounded-2xl shadow-xl">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=BookingPayment"
                alt="Payment QR"
                className="w-60 h-60 object-cover"
              />
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 text-green-400">
              <span>✔</span> <span>Secure Transaction</span>
            </div>
            <div className="flex items-center gap-3 text-green-400">
              <span>✔</span> <span>Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-3 text-green-400">
              <span>✔</span> <span>24/7 Customer Support</span>
            </div>
          </div>

          <button
            onClick={completePayment}
            className="w-full mt-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Payment Completed
          </button>

          <button
            onClick={cancelBooking}
            className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Cancel Booking
          </button>

          <p className="text-center text-gray-400 text-sm mt-5">
            Your payment is protected with industry standard security encryption.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;