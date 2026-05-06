import dataset from "../utilities/rawdata";

export default function Dineout() {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-20 after:h-1.5 after:bg-orange-500 after:rounded-full">
          Dineout Restaurants
        </h2>
        <p className="text-gray-500 mt-6 mb-12 text-lg">Discover the best dining experiences near you</p>

        <div className="relative group/slider">
          {/* Premium Edge Fades */}
          <div className="absolute left-0 top-0 w-16 h-full z-10 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute right-0 top-0 w-16 h-full z-10 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"></div>

          <div className="flex flex-nowrap overflow-x-auto gap-8 pb-10 pt-2 px-2 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {dataset.map((restaurant) => (
              <div 
                key={restaurant.id} 
                className="bg-white rounded-3xl shadow-md flex-shrink-0 w-80 overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 group"
              >
                <div className="relative  overflow-hidden">
                  <a href={restaurant.url} target="_blank" rel="noopener noreferrer">
                    <img 
                      src={restaurant.image} 
                      alt={restaurant.name} 
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                  </a>
                  <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-2xl text-sm font-bold shadow-lg">
                    ★ {restaurant.rating}
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>   
                
                <div className="p-6">
                  <a href={restaurant.url} target="_blank" rel="noopener noreferrer">
                    <h3 className=" text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-300 line-clamp-1">
                      {restaurant.name}
                    </h3>
                  </a>
                  <p className="text-gray-500 mt-2 font-medium line-clamp-1">{restaurant.cuisines}</p>
                  
                  <div className="flex items-center justify-between mt-5 text-sm font-semibold text-gray-600">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                      {restaurant.location}
                    </div>
                    <span className="text-gray-400">|</span>
                    <div className="text-gray-700">{restaurant.costForTwo}</div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{restaurant.reviews} reviews</p>
                    <a 
                      href={restaurant.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-center bg-orange-500 text-white px-5 py-2.5 rounded-xl hover:bg-orange-600 transition-all duration-300 font-bold text-sm shadow-orange-200 shadow-lg hover:shadow-orange-300 active:scale-95"
                    >
                      Book Table
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

