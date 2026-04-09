"use client";

import React, { useState } from 'react';

const HeroSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Execute backend route to send email/alert
    // keep this minimal for now - caller can wire to app/api/contact/route
    console.log('Submitting Lead:', formData);
    // Optionally navigate after submit
    // window.location.href = '/portfolio';
  };

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* 4K Cinematic Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for Text Readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-slate-900/65 z-10"></div>

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-5xl px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Side: Value Proposition */}
        <div className="text-left md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Terre Haute’s Premier Renovations. <span className="text-blue-400">Built on Time, Priced with Transparency.</span>
          </h1>
          <p className="text-lg text-gray-200 mb-6 leading-relaxed">
            Stop guessing on your remodel. Get exactly what you want, when you want it, from a local team with serious skin in the game.
          </p>

          <ul className="text-gray-300 space-y-2 mb-8 hidden md:block">
            <li className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Transparent Scopes of Work
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Zero Hidden Fees
            </li>
          </ul>
        </div>

        {/* Right Side: Lead Capture Form (The Squeeze) */}
        <div className="w-full md:w-[450px] p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-2 text-center">
            Request Your Free Estimate
          </h3>
          <p className="text-sm text-gray-300 mb-6 text-center">
            Enter your details below to skip the wait line.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/95 text-slate-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/95 text-slate-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number (Optional)"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/95 text-slate-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full py-4 mt-2 font-bold text-white transition-all duration-300 rounded-lg bg-blue-600 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              GET YOUR FREE ESTIMATE
            </button>
          </form>

          {/* Trust Badges */}
          <div className="mt-6 pt-4 border-t border-white/20">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
                Licensed • Bonded • Insured
              </span>
              <span className="text-xs text-gray-400 flex items-center">
                📍 Locally Owned in Terre Haute, IN
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
