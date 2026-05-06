import { Link } from "react-router-dom";

export default function Restcard({ item }) {
    const info = item.info;

    return (
        <Link to={"/city/delhi/" + info.id} className="block group">
            <div className="premium-card overflow-hidden">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                    <img
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.cloudinaryImageId}`}
                        alt={info.name}
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Quick Badges */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl shadow-xl">
                            <span className="text-orange-500 font-black text-sm">★</span>
                            <span className="text-slate-800 font-bold text-sm">{info.avgRating}</span>
                        </div>
                        <div className="bg-orange-500 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-xl uppercase tracking-widest">
                            {info.sla.slaString}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-7 space-y-4">
                    <div className="space-y-1">
                        <h2 className="font-black text-xl text-slate-800 truncate tracking-tight group-hover:text-orange-600 transition-colors">
                            {info.name}
                        </h2>
                        <div className="flex flex-wrap gap-1">
                            {info.cuisines?.slice(0, 2).map((cuisine, i) => (
                                <span key={i} className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">
                                    {cuisine}{i < 1 ? " •" : ""}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">Location</span>
                            <span className="text-xs font-bold text-slate-500 truncate max-w-[120px]">{info.areaName}</span>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
