import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addlist, increment, decrement } from "./slice";

export default function Restinfo({ item }) {
    const price =
        item?.price ||
        item?.defaultPrice ||
        item?.variantsV2?.pricingModels?.[0]?.price;

    const rating = item?.ratings?.aggregatedRating?.rating;
    
    // Get count from Redux store instead of local state
    const cartItem = useSelector((state) => 
        state.cart.items.find((i) => i.id === item?.id)
    );
    const count = cartItem ? cartItem.quantity : 0;
    
    const dispatch = useDispatch();

    function handleAddToCart() {
        dispatch(addlist(item));
    }

    function handleIncrement() {
        dispatch(increment(item));
    }

    function handleDecrement() {
        dispatch(decrement(item));
    }

    return (
        <div className="group w-full flex justify-between gap-10 py-8 border-b border-slate-100 last:border-0 hover:bg-slate-50/30 transition-all duration-500 rounded-[2rem] px-4 -mx-4">
            
            {/* LEFT SIDE - CONTENT */}
            <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 border-2 flex items-center justify-center rounded-[4px] ${item?.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                        <div className={`w-2 h-2 rounded-full ${item?.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                    </div>
                    {item?.ribbon?.text && (
                        <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-50 px-2.5 py-1 rounded-lg">
                            {item.ribbon.text}
                        </span>
                    )}
                </div>
                
                <div className="space-y-1">
                    <h3 className="font-black text-xl text-slate-800 group-hover:text-orange-600 transition-colors leading-tight">
                        {item?.name}
                    </h3>
                    <div className="flex items-center gap-3">
                        <p className="font-bold text-slate-900 text-lg">
                            {price ? `₹${price / 100}` : "₹199"}
                        </p>
                        {rating && rating !== "--" && (
                            <div className="flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-xl text-green-700 text-xs font-black shadow-sm">
                                ★ {rating}
                            </div>
                        )}
                    </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed max-w-lg line-clamp-2 font-medium">
                    {item?.description || "A delicious dish prepared with fresh ingredients and traditional spices by our expert chefs."}
                </p>
            </div>

            {/* RIGHT SIDE - IMAGE & ACTIONS */}
            <div className="relative w-44 h-44 flex-shrink-0">
                {item?.imageId ? (
                    <div className="w-full h-full rounded-3xl overflow-hidden shadow-[0_10px_30px_rgb(0,0,0,0.05)] group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] transition-all duration-700">
                        <img
                            src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.imageId}`}
                            alt={item?.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                    </div>
                ) : (
                    <div className="w-full h-full bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center text-xs text-slate-300 font-black uppercase tracking-widest text-center px-4">
                        Chef's Special
                    </div>
                )}

                {/* PREMIUM ADD BUTTON */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[80%]">
                    {count === 0 ? (
                        <button 
                            onClick={handleAddToCart}
                            className="w-full bg-white text-green-600 font-black px-6 py-3 rounded-2xl shadow-xl border border-slate-100 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300 active:scale-95 uppercase tracking-widest text-sm"
                        >
                            Add
                        </button>
                    ) : (
                        <div className="w-full flex items-center justify-between bg-white px-3 py-3 rounded-2xl shadow-2xl border border-slate-100">
                            <button 
                                onClick={handleDecrement}
                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors font-black text-xl"
                            >
                                −
                            </button>
                            <span className="font-black text-green-600">{count}</span>
                            <button 
                                onClick={handleIncrement}
                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-colors font-black text-xl"
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
