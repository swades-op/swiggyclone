import { useState } from "react";
import Restinfo from "./Restinfo";

export default function Menucard({ menucard }) {
    const [open, setOpen] = useState(true);

    if (!menucard) return null;

    const totalItems = (menucard?.itemCards?.length || 0) +
        (menucard?.categories?.reduce(
            (acc, cat) => acc + (cat?.itemCards?.length || 0),
            0
        ) || 0);

    return (
        <div className="w-full max-w-4xl mx-auto mb-10 bg-white rounded-[2.5rem] shadow-[0_10px_50px_-12px_rgba(0,0,0,0.05)] border border-slate-50 overflow-hidden transition-all duration-700">

            {/* HEADER - ACCORDION TRIGGER */}
            <div
                className="flex justify-between items-center px-10 py-8 cursor-pointer hover:bg-slate-50/50 transition-all group"
                onClick={() => setOpen(!open)}
            >
                <div className="space-y-2">
                    <h2 className="font-black text-2xl md:text-3xl text-slate-800 tracking-tight group-hover:text-orange-600 transition-colors">
                        {menucard?.title || "Menu Section"}
                    </h2>
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-black text-slate-400">
                                    {i}
                                </div>
                            ))}
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                            {totalItems} Items Available
                        </p>
                    </div>
                </div>

                {/* Toggle icon */}
                <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center transition-all duration-500 ${open ? "rotate-180 bg-orange-500 text-white shadow-lg shadow-orange-200" : "text-slate-400 border border-slate-100"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
            </div>

            {/* CONTENT AREA */}
            <div className={`transition-all duration-700 ease-in-out ${open ? "max-h-[10000px] opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}>
                <div className="px-10 pb-10">
                    
                    {/* DIRECT ITEMS */}
                    <div className="space-y-2">
                        {menucard?.itemCards?.map((item) => (
                            <Restinfo
                                key={item?.card?.info?.id}
                                item={item?.card?.info}
                            />
                        ))}
                    </div>

                    {/* NESTED CATEGORIES */}
                    {menucard?.categories?.map((cat, index) => (
                        <div key={index} className="mt-12 first:mt-6">
                            {/* Subcategory title with Modern Divider */}
                            <div className="relative flex items-center gap-4 mb-8">
                                <h3 className="flex-shrink-0 font-black text-sm text-slate-300 uppercase tracking-[0.2em]">
                                    {cat?.title}
                                </h3>
                                <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-100 to-transparent"></div>
                            </div>

                            <div className="space-y-2">
                                {cat?.itemCards?.map((item) => (
                                    <Restinfo
                                        key={item?.card?.info?.id}
                                        item={item?.card?.info}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}