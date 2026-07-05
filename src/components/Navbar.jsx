import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  let navigate = useNavigate();

  function goLogin() {
    navigate("/login");
  }

  function goSignup() {
    navigate("/signup");
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-3xl font-bold text-white tracking-wide cursor-pointer">
          Booking
          <span className="text-cyan-400">Pro</span>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <li>
            <Link to="/" className="hover:text-cyan-400 transition duration-300">Home</Link>
          </li>
          <li>
            <Link to="/booking" className="hover:text-cyan-400 transition duration-300">Booking</Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-cyan-400 transition duration-300">Services</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-cyan-400 transition duration-300">About</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-cyan-400 transition duration-300">Contact</Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={goLogin}
            className="px-5 py-2 border border-cyan-400 text-cyan-400 rounded-xl hover:bg-cyan-400 hover:text-black transition-all duration-300"
          >
            Login
          </button>
          <button
            onClick={goSignup}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;