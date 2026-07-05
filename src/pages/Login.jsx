import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  let navigate = useNavigate();

  let [data, setData] = useState({
    email: "",
    password: "",
  });

  function change(e) {
    let name = e.target.name;
    let value = e.target.value;
    
  
    let temp = {
      email: data.email,
      password: data.password
    };
    
    temp[name] = value;
    setData(temp);
  }

  function login(e) {
    e.preventDefault();

    let storageItem = localStorage.getItem("user");
    let userData = JSON.parse(storageItem);

    if (userData !== null) {
      // Step-by-step check
      let emailMatch = userData.email === data.email;
      let passMatch = userData.password === data.password;

      if (emailMatch === true && passMatch === true) {
        alert("Login Successful ✅");
        navigate("/");
      } else {
        alert("Invalid Email or Password ❌");
      }
    } else {
      alert("Invalid Email or Password ❌");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <form onSubmit={login} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-cyan-500 flex items-center justify-center text-4xl shadow-lg">
              🔐
            </div>
            <h2 className="text-4xl font-bold text-white mt-5">Welcome Back</h2>
            <p className="text-gray-300 mt-3">
              Login to access your bookings and continue your journey.
            </p>
          </div>

          <div className="space-y-5">
            <label className="block text-gray-200 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email Address"
              onChange={change}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />

            <label className="block text-gray-200 mb-2">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              onChange={change}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Login
          </button>
          
          <div className="text-center text-gray-300 mt-6">
            Don't have an account?
            <Link to="/signup" className="ml-2 text-cyan-400 hover:text-cyan-300 font-semibold">
              Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;