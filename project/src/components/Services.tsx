import { Building2, Key, Heart, TrendingUp, FileText, Users, Sparkles, Calendar } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Property Management',
    description: 'Comprehensive property solutions including rent collection, maintenance, tenancy management, and premium marketing services.',
    features: ['Rent Collection', 'Maintenance', 'Tenant Management', 'Property Marketing'],
  },
  {
    icon: Key,
    title: 'Serviced Apartments',
    description: 'Luxurious fully-furnished apartments in prime locations. Your home away from home with hotel-like amenities.',
    features: ['Prime Locations', 'Fully Furnished', 'Flexible Duration', '24/7 Support'],
  },
  {
    icon: Heart,
    title: 'Elderly Care',
    description: 'Comprehensive healthcare, wellness, and lifestyle support for your loved ones with compassion and professionalism.',
    features: ['Health & Fitness', 'Tech Support', 'Legal Assistance', 'Special Celebrations'],
  },
  {
    icon: TrendingUp,
    title: 'Investments & Insurance',
    description: 'Expert wealth advisory, insurance solutions, and real estate guidance tailored for NRIs seeking growth.',
    features: ['Wealth Advisory', 'Life Insurance', 'Health Insurance', 'Real Estate'],
  },
  {
    icon: FileText,
    title: 'Legal & Documentation',
    description: 'Seamless handling of certificates, PAN applications, tax filings, attestations, and legal consultations.',
    features: ['IT Returns', 'Certificates', 'Attestation', 'Legal Advice'],
  },
  {
    icon: Users,
    title: 'Healthcare Assistance',
    description: 'Doctor appointments, specialist consultations, and complete hospitalization support across India.',
    features: ['Doctor Visits', 'Hospitalization', 'Specialist Care', 'Medical Coordination'],
  },
  {
    icon: Sparkles,
    title: 'Events & Gatherings',
    description: 'Curated planning and flawless execution of family events, celebrations, and special occasions.',
    features: ['Venue Selection', 'Catering', 'Décor Setup', 'Complete Coordination'],
  },
  {
    icon: Calendar,
    title: 'Concierge Services',
    description: 'Personalized assistance for everyday tasks and special requirements with premium attention to detail.',
    features: ['Personal Errands', 'Gift Services', 'Travel Coordination', '24/7 Availability'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(239,68,68,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-red-500 text-xs md:text-sm font-light tracking-widest uppercase mb-4 block">
            Premium Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extralight text-white mb-4 md:mb-6 px-4">
            Comprehensive <span className="font-light">Solutions</span>
          </h2>
          <p className="text-gray-400 font-light text-base md:text-lg max-w-2xl mx-auto px-4">
            Tailored exclusively for discerning NRIs who demand excellence in every aspect of their India experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 md:p-8 hover:bg-slate-800 transition-all duration-500 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-500/10 hover:-translate-y-2 rounded"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t" />

              <service.icon className="w-10 h-10 md:w-12 md:h-12 text-red-500 mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500" />

              <h3 className="text-lg md:text-xl font-light text-white mb-3 md:mb-4 tracking-wide">
                {service.title}
              </h3>

              <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                {service.description}
              </p>

              <ul className="space-y-1.5 md:space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-500 text-xs font-light flex items-center gap-2">
                    <span className="w-1 h-1 bg-red-500 rounded-full flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
