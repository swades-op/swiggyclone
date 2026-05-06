import React from "react";
import fruitscategories from "../utilities/Fruitsrandom";

export default function Fruits() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
      <div className="flex justify-between items-end mb-12">
        <div className="space-y-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">
            Order Our <span className="text-orange-600">Best Picks</span>
          </h2>
          <div className="w-20 h-1.5 bg-orange-500 rounded-full"></div>
        </div>
        
        <div className="hidden sm:flex gap-2">
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
        </div>
      </div>

      <div className="relative group/slider">
        {/* Premium Edge Fades */}
        <div className="absolute left-0 top-0 w-32 h-full z-10 bg-gradient-to-r from-white via-white/50 to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 h-full z-10 bg-gradient-to-l from-white via-white/50 to-transparent pointer-events-none"></div>

        <div className="flex overflow-x-auto gap-10 py-6 px-4 scrollbar-hide">
          {fruitscategories.map((category, index) => (
            <a 
              key={category.id} 
              href={category.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-shrink-0 group cursor-pointer no-underline animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-44 h-44 rounded-[2.5rem] overflow-hidden bg-slate-50 shadow-sm group-hover:shadow-xl transition-all duration-500 relative">
                <img
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/${category.imageId}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={category.name}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
              </div>
              <h3 className="mt-6 text-center font-bold text-slate-800 transition-colors duration-300 group-hover:text-orange-600 text-lg tracking-tight">
                {category.name}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}