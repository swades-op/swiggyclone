import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="relative bg-[#ff5200] min-h-screen overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-600/20 to-transparent pointer-events-none"></div>
            
            {/* Nav Bar */}
            <nav className="flex justify-between items-center p-8 px-12 relative z-20">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#ff5200] font-black text-2xl shadow-xl group-hover:rotate-12 transition-transform">S</div>
                    <span className="text-3xl font-black text-white tracking-tighter">SWIGGY</span>
                </div>
                
                <div className="hidden md:flex gap-10 items-center">
                    <div className="flex gap-8 text-white/80 text-xs font-black tracking-[0.2em] uppercase">
                        <a target="_blank" href="https://www.swiggy.com/corporate" className="hover:text-white transition-colors">Corporate</a>
                        <a target="_blank" href="https://www.swiggy.com/partner" className="hover:text-white transition-colors">Partner</a>
                        <a target="_blank" href="https://www.swiggy.com/app" className="hover:text-white transition-colors">App</a>
                    </div>
                    <a target="_blank" href="https://www.swiggy.com/login" className="bg-white text-[#ff5200] px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 active:scale-95 shadow-lg">
                        Sign in
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative pt-20 pb-24 px-6 z-10">
                {/* Floating Elements with Custom Animations */}
                <img 
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" 
                    className="absolute h-[500px] w-auto -top-20 -left-20 opacity-40 md:opacity-100 animate-float pointer-events-none" 
                    alt=""
                />
                <img 
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" 
                    className="absolute h-[500px] w-auto top-20 -right-20 opacity-40 md:opacity-100 animate-float pointer-events-none" 
                    style={{ animationDelay: '1s' }}
                    alt=""
                />

                <div className="max-w-5xl mx-auto text-center space-y-10">
                    <div className="space-y-4 animate-slide-up">
                        <h1 className="text-7xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter drop-shadow-2xl">
                            Order food & <br/>
                            <span className="text-orange-200">groceries.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
                            Discover the best restaurants, fastest delivery, and freshest essentials. 
                            <span className="block mt-4 font-black text-white text-4xl">Swiggy it!</span>
                        </p>
                    </div>

                    {/* Modern Search Bar - Premium Upgrade */}
                    <div className="flex flex-col md:flex-row items-center bg-white p-3 w-full max-w-4xl mx-auto rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.3)] mt-16 transition-all hover:shadow-[0_40px_120px_rgba(0,0,0,0.4)] animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center flex-1 w-full px-6 border-b md:border-b-0 md:border-r border-slate-100 py-4 group">
                            
                            <input
                                type="text"
                                placeholder="Enter your delivery location..."
                                className="outline-none w-full text-slate-800 font-bold placeholder:text-slate-400 text-lg"
                            />
                        </div>
                        <div className="flex items-center flex-[1.5] w-full px-6 py-4 group">
                            
                            <input
                                type="text"
                                placeholder="Search for restaurants or dishes"
                                className="outline-none w-full text-slate-800 font-bold placeholder:text-slate-400 text-lg"
                            />
                        </div>
                        <button className="w-full md:w-auto bg-[#ff5200] text-white font-black px-12 py-5 rounded-[2rem] hover:bg-slate-900 transition-all duration-500 uppercase tracking-widest text-sm shadow-xl hover:shadow-2xl active:scale-95">
                            Find Food
                        </button>
                    </div>
                </div>
            </div>

            {/* Banner Cards */}
            <div className="flex flex-wrap justify-center gap-12 " style={{ animationDelay: '0.4s' }}>
                {[
                    { img: "ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png", link: "/restaurants", title: "Food" },
                    { img: "b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png", link: "https://www.swiggy.com/instamart", title: "Instamart" },
                    { img: "b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png", link: "https://www.swiggy.com/dineout", title: "Dineout" }
                ].map((item, i) => (
                    <Link 
                        key={i}
                        to={item.link.startsWith("/") ? item.link : { pathname: item.link }} 
                        target={item.link.startsWith("/") ? "_self" : "_blank"}
                        className="group relative overflow-hidden rounded-[2.5rem] transition-all duration-700 hover:scale-95 shadow-lg hover:shadow-2xl"
                    >
                        <img 
                            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/${item.img}`} 
                            className="h-[400px] w-[340px] object-cover transition-transform duration-1000 group-hover:scale-110" 
                            alt={item.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 ">
                            <div className="space-y-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                                <span className="text-orange-500 font-black text-xs uppercase tracking-[0.3em]">Explore Now</span>
                                <h3 className="text-white font-black text-3xl uppercase tracking-tighter leading-none">{item.title} →</h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </header>
    );
}
