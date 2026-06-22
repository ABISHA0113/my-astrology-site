import React from 'react';

export default function LightAstrologyHero() {
  return (
    <section className="relative w-full min-h-screen bg-[#FDFBF7] text-slate-800 overflow-hidden font-sans">
      
      {/* 1. Soft Pastel Gradient Orbs (The "Gradient Accents") */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-[100px] opacity-70" />
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-rose-200/40 rounded-full mix-blend-multiply filter blur-[100px] opacity-70" />
      <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-amber-100/40 rounded-full mix-blend-multiply filter blur-[120px] opacity-70" />

      {/* 2. Navigation Header */}
      <nav className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <span className="font-serif text-xl font-medium tracking-wide text-slate-900">Lumina</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#horoscope" className="hover:text-indigo-600 transition-colors">Horoscope</a>
          <a href="#tarot" className="hover:text-indigo-600 transition-colors">Tarot Reading</a>
          <a href="#charts" className="hover:text-indigo-600 transition-colors">Birth Charts</a>
          <a href="#readers" className="hover:text-indigo-600 transition-colors">Psychics</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-slate-600 font-medium hover:text-slate-900 transition-colors">Log In</button>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
            Get Started
          </button>
        </div>
      </nav>

      {/* 3. Hero Content Split Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-12 pb-24 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">
        
        {/* Left Column: Typography Hierarchy */}
        <div className="flex flex-col items-start space-y-8 max-w-2xl">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-slate-200/60 shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
            <span className="text-sm font-medium text-slate-700">Daily insights updated for you</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-slate-900 leading-[1.1] tracking-tight">
            Discover Your <br />
            <span className="italic text-indigo-600">Cosmic Path</span> <br />
            Through Tarot
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            Connect with the universe. Get personalized tarot readings, daily horoscopes, and birth chart analyses from expert astrologers to guide your journey.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 group">
              Start Free Reading
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button className="bg-white text-slate-700 px-8 py-4 rounded-full font-medium text-lg hover:bg-slate-50 transition-all border border-slate-200 shadow-sm flex items-center justify-center gap-2">
              <span className="text-amber-500 text-xl">★</span>
              Read Reviews
            </button>
          </div>

          {/* Social Proof Section */}
          <div className="flex items-center gap-4 pt-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden`}>
                  <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="User avatar" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-sm text-slate-600">
              <span className="font-bold text-slate-900">4.9/5</span> from 2,000+ reviews
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Card Composition */}
        <div className="relative h-[600px] w-full hidden lg:flex items-center justify-center">
          
          {/* Decorative rotating zodiac-style ring */}
          <div className="absolute w-[500px] h-[500px] rounded-full border border-slate-200/80 animate-[spin_60s_linear_infinite]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-200" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-rose-200" />
          </div>

          {/* Overlapping Card 1 - The Sun (Front) */}
          <div className="absolute z-20 w-64 h-96 bg-white rounded-2xl p-4 shadow-2xl shadow-indigo-900/10 border border-slate-100 transform rotate-[-6deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer">
            <div className="w-full h-full border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-between">
              <div className="w-full h-48 bg-amber-50 rounded-lg flex items-center justify-center">
                <span className="text-7xl filter drop-shadow-md">☀️</span>
              </div>
              <div className="text-center w-full">
                <h3 className="font-serif text-xl text-slate-900 mb-1">The Sun</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Major Arcana</p>
                <p className="text-xs text-slate-600">
                  Positivity, fun, warmth, and success. The universe is smiling upon you.
                </p>
              </div>
            </div>
          </div>

          {/* Overlapping Card 2 - The Moon (Back) */}
          <div className="absolute z-10 w-64 h-96 bg-slate-50/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl shadow-slate-900/5 border border-slate-200 transform translate-x-28 translate-y-12 rotate-[8deg] hover:rotate-[12deg] hover:translate-x-32 transition-all duration-500 ease-out cursor-pointer">
            <div className="w-full h-full border border-slate-300 rounded-xl p-3 flex flex-col items-center justify-between">
              <div className="w-full h-48 bg-indigo-50 rounded-lg flex items-center justify-center">
                <span className="text-7xl filter drop-shadow-md">🌙</span>
              </div>
              <div className="text-center w-full">
                <h3 className="font-serif text-xl text-slate-900 mb-1">The Moon</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Major Arcana</p>
                <p className="text-xs text-slate-600">
                  Intuition, illusions, and dreams. Trust your inner voice to guide you.
                </p>
              </div>
            </div>
          </div>

          {/* Floating 'Daily Insight' Badge */}
          <div className="absolute z-30 -bottom-4 right-12 bg-white p-4 rounded-2xl shadow-xl shadow-rose-900/10 border border-slate-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-xl">
              ✨
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Daily Insight</p>
              <p className="text-xs text-slate-500">Your energy is shifting</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}