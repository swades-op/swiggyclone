import { useState, useEffect } from "react";
import Restcard from "./Restcard";
import Shallow from "./Shallow";

export default function Resturent() {
  const [resturent, setResturent] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const proxy = "https://corsproxy.io/?";
        const apiUrl =
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.786854&lng=86.202906&page_type=DESKTOP_WEB_LISTING";

        const response = await fetch(proxy + apiUrl);
        const data = await response.json();

        setResturent(
          data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
            ?.restaurants || []
        );
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);   
    
  if (resturent.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Shallow />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
            <span className="text-orange-500 font-black text-sm uppercase tracking-widest">Featured Selection</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Top Restaurant Chains in <br/>
            <span className="text-gradient">Jamshedpur</span>
          </h2>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-4 rounded-2xl bg-white border border-slate-100 text-slate-400 hover:text-orange-500 hover:border-orange-100 hover:shadow-lg transition-all active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button className="p-4 rounded-2xl bg-white border border-slate-100 text-slate-400 hover:text-orange-500 hover:border-orange-100 hover:shadow-lg transition-all active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {resturent.map((item, index) => (
          <div key={item.info.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <Restcard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}