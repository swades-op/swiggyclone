import categories from "../utilities/randomdata";
export default function Body(){
return( 
    <div className="w-[85%] mx-auto py-8">
        <h2 className="font-serif font-bold text-4xl text-gray-800 mb-2">Order our best food options</h2>
        <p className="text-gray-500 mb-8 text-lg">Explore top restaurants near you</p>
        <div className="flex flex-nowrap gap-8 p-4 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
            <div key={category.id} className="flex-shrink-0 group cursor-pointer">
                <a href={category.link} target="_blank">
                    <div className="relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2 ">
                        <img src={`https://media-assets.swiggy.com/swiggy/image/upload/${category.imageId}`} className="h-48 w-48 object-cover transition-transform duration-300 group-hover:scale-110 bg-gradient-to-t from-black/10 to-transparent p-3" alt={category.name} />
                    </div>
                </a>
            </div>
        ))}
        </div>
    </div>
)
}