import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Menucard from "./Menucard";
import data from "../utilities/mockmenu.json"; // Fallback data
import Shallow from "./Shallow";

export default function Resturentmenu() {
    const { id } = useParams();
    const [restdata, setrestdata] = useState([]);
    const [filterType, setFilterType] = useState("all");
    const [searchText, setSearchText] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const proxy = "https://corsproxy.io/?";
                const apiUrl = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=22.786854&lng=86.202906&restaurantId=${id}`;
                
                const response = await fetch(proxy + apiUrl);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const json = await response.json();
                
                const tempdata = json?.data?.cards
                    ?.find((c) => c?.groupedCard)
                    ?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

                const filterdata = tempdata.filter(
                    (item) => item?.card?.card?.itemCards || item?.card?.card?.categories
                );

                setrestdata(filterdata);
            } catch (error) {
                // eslint-disable-next-line no-console
                console.warn("API fetch failed, using fallback data:", error);
                
                const tempdata = data?.data?.cards
                    ?.find((c) => c?.groupedCard)
                    ?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];
                setrestdata(tempdata.filter(i => i?.card?.card?.itemCards || i?.card?.card?.categories));
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    // Local Shimmer for Menu Items
    const MenuShimmer = () => (
        <div className="space-y-10 animate-pulse">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-[2rem] p-8 space-y-6 border border-slate-50">
                    <div className="h-8 w-48 bg-slate-100 rounded-xl"></div>
                    <div className="space-y-4">
                        {[1, 2].map((j) => (
                            <div key={j} className="flex justify-between gap-10">
                                <div className="flex-1 space-y-3">
                                    <div className="h-6 w-3/4 bg-slate-50 rounded-lg"></div>
                                    <div className="h-4 w-1/2 bg-slate-50 rounded-lg"></div>
                                </div>
                                <div className="w-32 h-32 bg-slate-50 rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );

    const getAllItems = () => {
        let allItems = [];
        restdata.forEach(section => {
            const card = section?.card?.card;
            if (card?.itemCards) {
                allItems.push(...card.itemCards.map(i => i.card.info));
            }
            if (card?.categories) {
                card.categories.forEach(cat => {
                    if (cat?.itemCards) {
                        allItems.push(...cat.itemCards.map(i => i.card.info));
                    }
                });
            }
        });
        return allItems;
    };

    function handleSearch(e) {
        const value = e.target.value;
        setSearchText(value);
        if (value.length >= 2) {
            const allItems = getAllItems();
            const filtered = allItems.filter(item =>
                item.name.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered.slice(0, 8));
        } else {
            setSuggestions([]);
        }
    }

    const getFilteredData = () => {
        return restdata.map((section) => {
            const card = section?.card?.card;
            const filterLogic = (item) => {
                const info = item?.card?.info;
                const nameMatch = info?.name?.toLowerCase().includes(searchText.toLowerCase());
                const isVeg = info?.isVeg;
                const vegMatch =
                    filterType === "all" ||
                    (filterType === "veg" && isVeg) ||
                    (filterType === "non-veg" && !isVeg);
                return vegMatch && nameMatch;
            };

            const filteredItemCards = card?.itemCards?.filter(filterLogic);
            const filteredCategories = card?.categories
                ?.map((cat) => ({
                    ...cat,
                    itemCards: cat?.itemCards?.filter(filterLogic)
                }))
                .filter(cat => cat?.itemCards?.length > 0);

            return {
                ...section,
                card: {
                    ...section.card,
                    card: {
                        ...card,
                        itemCards: filteredItemCards,
                        categories: filteredCategories
                    }
                }
            };
        }).filter(section => {
            const card = section?.card?.card;
            return (card?.itemCards?.length > 0) || (card?.categories?.length > 0);
        });
    };

    const displayData = getFilteredData();

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            
            {/* SEARCH & FILTERS CONTAINER */}
            <div className="sticky top-24 z-30 space-y-6 mb-12 animate-slide-up">
                {/* 🔍 SEARCH BAR */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 group-focus-within:text-orange-500 transition-colors"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    </div>
                    <input
                        type="text"
                        value={searchText}
                        onChange={handleSearch}
                        placeholder="Search for your favorite dishes..."
                        className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-200 transition-all text-slate-700 font-bold placeholder:text-slate-400"
                    />

                    {/* Suggestions Dropdown */}
                    {suggestions.length > 0 && (
                        <div className="absolute w-full bg-white border border-slate-100 rounded-[2rem] shadow-2xl mt-3 z-50 overflow-hidden animate-slide-up">
                            {suggestions.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => {
                                        setSearchText(item.name);
                                        setSuggestions([]);
                                    }}
                                    className="p-5 hover:bg-orange-50 cursor-pointer flex justify-between items-center border-b border-slate-50 last:border-0 group/item"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-3 h-3 border flex items-center justify-center rounded-sm ${item.isVeg ? "border-green-600" : "border-red-600"}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`}></div>
                                        </div>
                                        <span className="font-bold text-slate-700 group-hover/item:text-orange-600 transition-colors">{item.name}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">In Menu</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* FILTER CHIPS */}
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                    <button
                        onClick={() => setFilterType("all")}
                        className={`flex-shrink-0 px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${filterType === "all" ? "bg-slate-900 text-white shadow-xl" : "bg-white text-slate-500 border border-slate-100 hover:border-slate-200"}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilterType("veg")}
                        className={`flex-shrink-0 px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${filterType === "veg" ? "bg-green-600 text-white shadow-xl" : "bg-white text-slate-500 border border-slate-100 hover:border-green-100 hover:text-green-600"}`}
                    >
                        <span className="w-2 h-2 rounded-full bg-current"></span>
                        Veg
                    </button>
                    <button
                        onClick={() => setFilterType("non-veg")}
                        className={`flex-shrink-0 px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${filterType === "non-veg" ? "bg-red-600 text-white shadow-xl" : "bg-white text-slate-500 border border-slate-100 hover:border-red-100 hover:text-red-600"}`}
                    >
                        <span className="w-2 h-2 rounded-full bg-current"></span>
                        Non-Veg
                    </button>
                </div>
            </div>

            {/* MENU ITEMS */}
            <div className="space-y-12">
                {loading ? (
                    <MenuShimmer />
                ) : displayData.length > 0 ? (
                    displayData.map((section, index) => (
                        <div key={section?.card?.card?.title || index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                            <Menucard menucard={section?.card?.card} />
                        </div>
                    ))
                ) : (
                    <div className="text-center py-24 space-y-4">
                        <div className="text-6xl">🍕</div>
                        <h3 className="text-2xl font-black text-slate-800">No dishes found</h3>
                        <p className="text-slate-400 font-medium">Try searching for something else or change filters.</p>
                        <button 
                            onClick={() => {setSearchText(""); setFilterType("all")}}
                            className="text-orange-500 font-black uppercase tracking-widest text-xs hover:underline mt-4"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}