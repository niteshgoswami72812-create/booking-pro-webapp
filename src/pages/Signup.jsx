import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  let navigate = useNavigate();

  let [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function user4(e) {
    let name = e.target.name;
    let value = e.target.value;
    let newUser = { ...user };
    newUser[name] = value;
    setUser(newUser);
  }

  function submit(e) {
    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match ❌")
      return
    }

    let userData = JSON.stringify(user)
    localStorage.setItem("user", userData)
    alert("Account Created Successfully ✅")
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <form
          onSubmit={submit}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-cyan-500 flex items-center justify-center text-4xl shadow-lg">
              👤
            </div>
            <h2 className="text-4xl font-bold text-white mt-5">Create Account</h2>
            <p className="text-gray-300 mt-3">
              Join BookingPro and start booking your dream packages today.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-gray-200 mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                onChange={user4}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
              />
            </div>

            <div>
              <label className="block text-gray-200 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email Address"
                onChange={user4}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
              />
            </div>

            <div>
              <label className="block text-gray-200 mb-2">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create Password"
                onChange={user4}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
              />
            </div>

            <div>
              <label className="block text-gray-200 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={user4}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Create Account
          </button>

          <div className="text-center text-gray-300 mt-6">
            Already have an account?
            <Link
              to="/login"
              className="ml-2 text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;