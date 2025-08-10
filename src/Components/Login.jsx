import React, { useState } from 'react';

const Login = ({ navigateTo, handleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onFormSubmit = (e) => {
    e.preventDefault(); // Prevents the page from reloading
    // In a real app, you'd add more validation here
    if (email && password) {
      handleLogin(); // Calls the function from App.jsx
    } else {
      alert("Please fill in all fields.");
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Background glowing shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 right-5 w-72 h-72 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      {/* Login Form Container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="relative p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-cyan-500/20">
          {/* Title */}
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Log in to access the CFI Model.
          </p>

          {/* Add the onSubmit handler to the form */}
          <form className="space-y-6" onSubmit={onFormSubmit}>
            <div>
              <label className="block text-cyan-300 mb-2" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-cyan-300 mb-2" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="text-right">
                <a href="#" className="text-sm text-cyan-400 hover:text-cyan-200 transition">Forgot Password?</a>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-cyan-500/50 transform hover:scale-105"
              >
                Log In
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-gray-400 mt-8">
            Don't have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('signup'); }} className="font-semibold text-cyan-400 hover:text-cyan-200 transition">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;