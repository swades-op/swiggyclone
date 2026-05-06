export default function Shallow() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="space-y-6">
          <div className="h-56 w-full bg-slate-100 rounded-[2.5rem] animate-pulse shadow-sm"></div>
          <div className="space-y-3 px-2">
            <div className="h-6 w-[80%] bg-slate-100 rounded-lg animate-pulse"></div>
            <div className="h-4 w-[40%] bg-slate-50 rounded-lg animate-pulse"></div>
            <div className="pt-4 flex justify-between items-center">
              <div className="h-4 w-20 bg-slate-50 rounded-lg animate-pulse"></div>
              <div className="h-10 w-10 bg-slate-50 rounded-2xl animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}