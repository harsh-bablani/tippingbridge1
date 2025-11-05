import { useState } from 'react';
import { Mail, Phone, MessageSquare, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the message for WhatsApp
    const serviceName = formData.service || 'Not specified';
    const whatsappMessage = `Hello Tipping Bridge!

*Name:* ${formData.name || 'Not provided'}
*Email:* ${formData.email || 'Not provided'}
*Phone:* ${formData.phone || 'Not provided'}
*Service Interest:* ${serviceName}
*Message:* ${formData.message || 'No message provided'}

I would like to inquire about your services.`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp number: +91 73036676000 (remove spaces and + for URL)
    const whatsappNumber = '9173036676000';
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(239,68,68,0.1),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-red-500 text-sm font-light tracking-widest uppercase mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extralight text-white mb-4 md:mb-6">
            Begin Your <span className="font-light text-red-500">Journey</span>
          </h2>
          <p className="text-gray-400 font-light text-base md:text-lg max-w-2xl mx-auto px-4">
            Experience the difference of premium NRI services. Our team is ready to assist you with personalized solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h3 className="text-xl md:text-2xl font-light text-white mb-6 md:mb-8">Connect With Us</h3>

            <div className="space-y-5 md:space-y-6 mb-8 md:mb-12">
              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-red-600/20 border border-red-500/30 flex items-center justify-center group-hover:bg-red-600/30 transition-colors duration-300 rounded">
                  <Phone className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-light mb-1 md:mb-2 text-sm md:text-base">Mobile</h4>
                  <p className="text-gray-400 font-light text-xs md:text-sm mb-1">Available 24/7 for urgent matters</p>
                  <a href="tel:+9173036676000" className="text-red-500 hover:text-red-400 transition-colors text-xs md:text-sm break-all">
                    +91 73036676000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-red-600/20 border border-red-500/30 flex items-center justify-center group-hover:bg-red-600/30 transition-colors duration-300 rounded">
                  <Mail className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-light mb-1 md:mb-2 text-sm md:text-base">Email</h4>
                  <p className="text-gray-400 font-light text-xs md:text-sm mb-1">Response within 24 hours</p>
                  <a href="mailto:info@tippingbridge.com" className="text-red-500 hover:text-red-400 transition-colors text-xs md:text-sm break-all">
                    info@tippingbridge.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-red-600/20 border border-red-500/30 flex items-center justify-center group-hover:bg-red-600/30 transition-colors duration-300 rounded">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-light mb-1 md:mb-2 text-sm md:text-base">Address</h4>
                  <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">
                    Plot No- 1791, Sector 52, Gurgaon, Haryana. Pin - 122002
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-red-600/20 border border-red-500/30 flex items-center justify-center group-hover:bg-red-600/30 transition-colors duration-300 rounded">
                  <MessageSquare className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-light mb-1 md:mb-2 text-sm md:text-base">WhatsApp</h4>
                  <p className="text-gray-400 font-light text-xs md:text-sm mb-1">Instant messaging support</p>
                  <a href="https://wa.me/9173036676000" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400 transition-colors text-xs md:text-sm">
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 md:p-8 rounded">
              <h4 className="text-white font-light text-base md:text-lg mb-4">Our Commitments</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 font-light text-xs md:text-sm">
                <li className="flex items-center gap-2 md:gap-3">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                  <span>Prompt response within hours</span>
                </li>
                <li className="flex items-center gap-2 md:gap-3">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                  <span>Transparent pricing with no hidden fees</span>
                </li>
                <li className="flex items-center gap-2 md:gap-3">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                  <span>Vetted professionals handling your needs</span>
                </li>
                <li className="flex items-center gap-2 md:gap-3">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                  <span>Reliable delivery and execution</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs md:text-sm font-light text-gray-400 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 px-4 md:px-6 py-3 md:py-4 text-white font-light text-sm md:text-base focus:outline-none focus:border-red-500/50 transition-colors rounded"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs md:text-sm font-light text-gray-400 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 px-4 md:px-6 py-3 md:py-4 text-white font-light text-sm md:text-base focus:outline-none focus:border-red-500/50 transition-colors rounded"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs md:text-sm font-light text-gray-400 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 px-4 md:px-6 py-3 md:py-4 text-white font-light text-sm md:text-base focus:outline-none focus:border-red-500/50 transition-colors rounded"
                  placeholder="Enter your phone"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-xs md:text-sm font-light text-gray-400 mb-2">
                  Service Interest
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/50 border border-slate-700/50 px-4 md:px-6 py-3 md:py-4 text-white font-light text-sm md:text-base focus:outline-none focus:border-red-500/50 transition-colors rounded"
                >
                  <option value="">Select a service</option>
                  <option value="Property Management">Property Management</option>
                  <option value="Serviced Apartments">Serviced Apartments</option>
                  <option value="Elderly Care">Elderly Care</option>
                  <option value="Investments & Insurance">Investments & Insurance</option>
                  <option value="Legal & Documentation">Legal & Documentation</option>
                  <option value="Healthcare Assistance">Healthcare Assistance</option>
                  <option value="Events & Gatherings">Events & Gatherings</option>
                  <option value="Concierge Services">Concierge Services</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs md:text-sm font-light text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/50 border border-slate-700/50 px-4 md:px-6 py-3 md:py-4 text-white font-light text-sm md:text-base focus:outline-none focus:border-red-500/50 transition-colors resize-none rounded"
                  placeholder="Tell us about your requirements"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 md:px-10 py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-light tracking-widest uppercase transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/50 rounded"
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
