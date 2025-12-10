import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Loginpage = () => {
  const { loginUser } = useContext(AuthContext);
  
  // Initialize with Student credentials by default
  const [username, setUsername] = useState("student");
  const [password, setPassword] = useState("password");
  // Track which radio button is active (default to student)
  const [selectedRole, setSelectedRole] = useState("student");

  // Logic to handle autofill based on selection
  const handleUserTypeChange = (e) => {
    const type = e.target.value;
    setSelectedRole(type); // Update the visual selection
    
    // Auto-fill credentials based on selection
    if (type === 'student') {
      setUsername('student');
      setPassword('password');
    } else if (type === 'committee') {
      setUsername('committee');
      setPassword('password');
    } else if (type === 'faculty') {
      setUsername('faculty');
      setPassword('password');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser(username, password);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center items-center px-6 py-12 lg:px-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative w-full max-w-md p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-white">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-slate-400 text-sm">Sign in to manage your events</p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={handleSubmit} method="POST">
            <div>
              <label className="block text-sm font-medium leading-6 text-slate-300 mb-3">
                Sign in as (Autofills Demo Credentials)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['faculty', 'committee', 'student'].map((type) => (
                  <div key={type} className="relative">
                    <input
                      type="radio"
                      name="userType"
                      id={type}
                      value={type}
                      required
                      checked={selectedRole === type} // Controlled input: checks the specific role
                      onChange={handleUserTypeChange}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={type}
                      className="block text-center cursor-pointer rounded-lg border border-slate-600 bg-slate-800/50 py-2 text-xs font-medium text-slate-300 hover:bg-slate-700 peer-checked:border-cyan-500 peer-checked:bg-cyan-500/20 peer-checked:text-cyan-400 transition-all capitalize"
                    >
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-slate-300">
                Username
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full rounded-xl border-0 bg-slate-800/50 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium leading-6 text-slate-300">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-xl border-0 bg-slate-800/50 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6 transition-all"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-3 py-3 text-sm font-bold leading-6 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-slate-400">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold leading-6 text-cyan-400 hover:text-cyan-300 transition-colors">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loginpage;