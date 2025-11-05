import { Shield, Sparkle, Zap, Award } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Absolute honesty and ethical standards in every interaction.',
  },
  {
    icon: Sparkle,
    title: 'Excellence',
    description: 'Superior quality service setting industry benchmarks.',
  },
  {
    icon: Zap,
    title: 'Dynamism',
    description: 'Adapting quickly to evolving challenges and regulations.',
  },
  {
    icon: Award,
    title: 'Courtesy',
    description: 'Genuine respect, empathy, and compassion for every client.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(239,68,68,0.08),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-32">
          <div>
            <span className="text-red-500 text-xs md:text-sm font-light tracking-widest uppercase mb-4 block">
              About Tipping Bridge
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6 md:mb-8 leading-tight">
              Your Trusted Partner for{' '}
              <span className="font-light text-red-500">Seamless NRI Living</span>
            </h2>
            <div className="space-y-4 md:space-y-6 text-gray-400 font-light text-sm md:text-base leading-relaxed">
              <p>
                Tipping Bridge is your one-stop solution for all NRI needs in India — from documentation and immigration to property management and personal concierge services.
              </p>
              <p>
                We specialize in making life seamless for Non-Resident Indians by delivering professional, reliable, and hassle-free services tailored to both everyday needs and major requirements.
              </p>
              <p>
                Whether it's legal paperwork, banking support, tax filing, or family coordination, our goal is to turn every trip back home into a true stress-free experience.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-600 to-red-800 opacity-20 blur-3xl" />
            <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 md:p-8 lg:p-12 rounded">
              <h3 className="text-xl md:text-2xl font-light text-white mb-4 md:mb-6">Our Vision</h3>
              <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                To emerge as the most trusted NRI service provider in India — a single, dependable platform where NRIs can rely on expert guidance and end-to-end solutions.
              </p>

              <h3 className="text-xl md:text-2xl font-light text-white mb-4 md:mb-6">Our Mission</h3>
              <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
                To simplify NRI life by offering expert, comprehensive support across all domains — saving valuable time through streamlined processes and unmatched efficiency.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extralight text-white mb-3 md:mb-4 px-4">
              Our Core <span className="font-light text-red-500">Values</span>
            </h3>
            <p className="text-gray-400 font-light text-sm md:text-base px-4">
              Principles that guide everything we do for our distinguished clients.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-500"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full mb-4 md:mb-6 group-hover:shadow-2xl group-hover:shadow-red-500/50 transition-all duration-500">
                  <value.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <h4 className="text-lg md:text-xl font-light text-white mb-2 md:mb-3">{value.title}</h4>
                <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed px-2">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
