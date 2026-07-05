function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company Info */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Booking
              <span className="text-cyan-400">Pro</span>
            </h2>
            <p className="leading-7 text-gray-400">
              Book your favorite hotels, flights, buses and events
              with ease. Fast, secure and reliable booking platform
              designed for modern travelers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li className="hover:text-cyan-400 cursor-pointer transition">Home</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Booking</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Services</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">About Us</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              <li className="hover:text-cyan-400 cursor-pointer transition">Help Center</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Contact Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">FAQs</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact
            </h3>
            <div className="space-y-3 text-gray-400">
              <p>📧 support@bookingpro.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Bhopal, Madhya Pradesh</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            © 2026 BookingPro. All Rights Reserved.
          </p>

          <div className="flex gap-4 mt-3 md:mt-0">
            {/* Social Icons - Handcoded for learner style */}
            <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500 flex items-center justify-center cursor-pointer transition">
              🌐
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500 flex items-center justify-center cursor-pointer transition">
              📘
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500 flex items-center justify-center cursor-pointer transition">
              📸
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500 flex items-center justify-center cursor-pointer transition">
              🐦
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;