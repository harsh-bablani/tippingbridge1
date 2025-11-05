import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <img
                src="/tippinglogo.jpg"
                alt="Tipping Bridge"
                className="h-8 w-8 md:h-10 md:w-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-light tracking-wider text-white">
                  TIPPING
                </span>
                <span className="text-xs font-light tracking-widest text-red-500">
                  BRIDGE
                </span>
              </div>
            </div>
            <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
              Your trusted partner for premium NRI services in India. Excellence, integrity, and reliability in every interaction.
            </p>
            <div className="flex gap-3 md:gap-4">
              <a
                href="#"
                className="w-9 h-9 md:w-10 md:h-10 border border-slate-700 flex items-center justify-center hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 rounded"
              >
                <Facebook className="w-4 h-4 text-gray-400 hover:text-red-500" />
              </a>
              <a
                href="#"
                className="w-9 h-9 md:w-10 md:h-10 border border-slate-700 flex items-center justify-center hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 rounded"
              >
                <Twitter className="w-4 h-4 text-gray-400 hover:text-red-500" />
              </a>
              <a
                href="#"
                className="w-9 h-9 md:w-10 md:h-10 border border-slate-700 flex items-center justify-center hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 rounded"
              >
                <Instagram className="w-4 h-4 text-gray-400 hover:text-red-500" />
              </a>
              <a
                href="#"
                className="w-9 h-9 md:w-10 md:h-10 border border-slate-700 flex items-center justify-center hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 rounded"
              >
                <Linkedin className="w-4 h-4 text-gray-400 hover:text-red-500" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-light text-base md:text-lg mb-4 md:mb-6 tracking-wide">Services</h3>
            <ul className="space-y-2 md:space-y-3">
              {[
                'Property Management',
                'Serviced Apartments',
                'Elderly Care',
                'Investments & Insurance',
                'Legal Documentation',
                'Healthcare Assistance',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-red-500 text-xs md:text-sm font-light transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-light text-base md:text-lg mb-4 md:mb-6 tracking-wide">Company</h3>
            <ul className="space-y-2 md:space-y-3">
              {['About Us', 'Our Vision', 'Core Values', 'Coverage Areas', 'Careers', 'Privacy Policy'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-red-500 text-xs md:text-sm font-light transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-light text-base md:text-lg mb-4 md:mb-6 tracking-wide">Contact</h3>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 md:gap-3">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-gray-400 text-xs md:text-sm font-light">Email</p>
                  <a
                    href="mailto:info@tippingbridge.com"
                    className="text-white text-xs md:text-sm hover:text-red-500 transition-colors break-all"
                  >
                    info@tippingbridge.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-gray-400 text-xs md:text-sm font-light">Mobile</p>
                  <a
                    href="tel:+9173036676000"
                    className="text-white text-xs md:text-sm hover:text-red-500 transition-colors"
                  >
                    +91 73036676000
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
            <p className="text-gray-500 text-xs md:text-sm font-light text-center md:text-left">
              © {currentYear} Tipping Bridge. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <a
                href="#"
                className="text-gray-500 hover:text-red-500 text-xs md:text-sm font-light transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-red-500 text-xs md:text-sm font-light transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-red-500 text-xs md:text-sm font-light transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
