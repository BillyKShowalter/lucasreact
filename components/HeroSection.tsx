"use client";

import React from 'react';
import Image from 'next/image';
import { LeadCaptureForm } from './LeadCaptureForm';

const HeroSection: React.FC = () => {
  // Using a high-end twilight exterior/patio shot that screams "Premium Build"
  const heroImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2500&auto=format&fit=crop";

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20 border-b border-white/10">
      {/* High-Res Static Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Lucas Construction Premium Build in Terre Haute"
          fill
          priority
          className="object-cover saturate-[0.8]"
          sizes="100vw"
        />
        {/* Dark Overlay for Text Readability - Matching globals.css dark mode */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 z-10"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Value Proposition */}
        <div className="text-left lg:w-[55%]">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-electric"></div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-electric">Terre Haute & Wabash Valley</p>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-light text-white tracking-tight mb-6 leading-[1.1]">
            Precision exterior renovations. <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Built without compromise.
            </span>
          </h1>
          <p className="text-lg text-primaryDark mb-8 leading-relaxed max-w-xl font-light">
            Stop guessing on your remodel. Get exactly what you want, when you want it, from a local team with serious skin in the game. Roofing, siding, and custom additions.
          </p>

          <ul className="text-white/80 space-y-4 mb-8 hidden md:block font-light">
            <li className="flex items-center">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-electric/20 mr-3">
                <svg className="w-3.5 h-3.5 text-electric" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              </span>
              Transparent Scopes of Work
            </li>
            <li className="flex items-center">
               <span className="flex items-center justify-center w-6 h-6 rounded-full bg-electric/20 mr-3">
                <svg className="w-3.5 h-3.5 text-electric" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              </span>
              Zero Hidden Fees
            </li>
          </ul>
        </div>

        {/* Right Side: Lead Capture Form (The Squeeze) */}
        <div className="w-full lg:w-[45%] max-w-md liquid-glass p-8 rounded-[24px] border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
          <h3 className="text-2xl font-light text-white mb-2">
            Secure Your Commission
          </h3>
          <p className="text-sm font-light text-primaryDark mb-8">
            Enter your details below to skip the wait line. We respond within 24 hours.
          </p>

          <LeadCaptureForm
            includeMessageField={false}
            defaultMessage="Hero section lead capture"
            buttonText="GET FREE ESTIMATE"
            formClassName="flex flex-col space-y-4"
            fieldClassName="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-white/30 focus:border-electric/50 focus:ring-1 focus:ring-electric/50 transition-all font-light"
            buttonClassName="w-full py-4 mt-2 font-bold tracking-widest text-[11px] text-white transition-all duration-300 rounded-lg btn-electric-glass"
          />

          {/* Trust Badges */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-[10px] font-bold tracking-[0.2em] text-electric uppercase">
                Licensed • Bonded • Insured
              </span>
              <span className="text-xs font-light text-primaryDark flex items-center">
                Locally Owned in Terre Haute, IN
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
