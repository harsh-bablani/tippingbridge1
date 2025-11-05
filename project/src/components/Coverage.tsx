import { MapPin } from 'lucide-react';

const cities = [
  { name: 'Delhi', type: 'metro' },
  { name: 'Gurgaon', type: 'metro' },
  { name: 'Noida', type: 'metro' },
  { name: 'Mumbai', type: 'metro' },
  { name: 'Pune', type: 'metro' },
  { name: 'Kolkata', type: 'metro' },
  { name: 'Jaipur', type: 'city' },
  { name: 'Chandigarh', type: 'city' },
  { name: 'Lucknow', type: 'city' },
  { name: 'Amritsar', type: 'city' },
  { name: 'Ludhiana', type: 'city' },
  { name: 'Jodhpur', type: 'city' },
  { name: 'Udaipur', type: 'city' },
  { name: 'Kanpur', type: 'city' },
  { name: 'Allahabad', type: 'city' },
  { name: 'Ghaziabad', type: 'city' },
  { name: 'Meerut', type: 'city' },
  { name: 'Faridabad', type: 'city' },
  { name: 'Palwal', type: 'city' },
  { name: 'Manesar', type: 'city' },
];

export default function Coverage() {
  return (
    <section id="coverage" className="py-20 md:py-32 bg-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-red-500 text-xs md:text-sm font-light tracking-widest uppercase mb-4 block">
            Pan-India Presence
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extralight text-white mb-4 md:mb-6 px-4">
            Serving Across <span className="font-light text-red-500">India</span>
          </h2>
          <p className="text-gray-400 font-light text-base md:text-lg max-w-2xl mx-auto px-4">
            Strategic presence in major cities and metros, ensuring premium service delivery wherever you need us.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {cities.map((city, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 p-4 md:p-6 hover:bg-slate-900 hover:border-red-500/50 transition-all duration-500 hover:shadow-lg hover:shadow-red-500/10 hover:-translate-y-1 rounded"
            >
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-red-500 mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-white font-light tracking-wide text-sm md:text-base">{city.name}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                {city.type}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 text-center px-4">
          <p className="text-gray-400 font-light text-base md:text-lg mb-6 md:mb-8">
            Don't see your city? We're expanding rapidly.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 md:px-10 py-3 md:py-4 border border-red-500/50 hover:bg-red-600 text-white text-xs md:text-sm font-light tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-red-600/30 rounded"
          >
            Request Coverage
          </a>
        </div>
      </div>
    </section>
  );
}
