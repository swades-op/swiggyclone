import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Resturentheader() {
    const cartItems = useSelector((state) => state.cart.items);
    
    return (
        <header className="sticky top-0 z-50 glass-morphism px-6 py-4 mb-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-200 group-hover:rotate-12 transition-transform">
                        S
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-slate-800">
                        SWIGGY<span className="text-orange-500">.</span>
                    </span>
                </Link>

                <div className="flex items-center gap-8">
                    <nav className="hidden md:flex items-center gap-6">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/offers" className="nav-link">Offers</Link>
                        <Link to="/help" className="nav-link">Help</Link>
                    </nav>

                    <Link to="/cart" className="relative group p-2">
                        <div className="bg-slate-100 p-2.5 rounded-2xl group-hover:bg-orange-50 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 group-hover:text-orange-500 transition-colors"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        </div>
                        {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-pulse-soft">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}