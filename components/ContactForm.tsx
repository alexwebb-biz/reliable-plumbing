import React, { useState } from 'react';
import CTAButton from './CTAButton';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    service: 'General Plumbing',
    urgency: 'medium',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">Contact Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Get In Touch</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Ready to fix that leak or start your renovation? Fill out the form below or give us a call for immediate assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 bg-blue-900 rounded-2xl p-10 text-white shadow-xl flex flex-col justify-between h-full">
            <div>
              <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
              <p className="text-blue-200 mb-8 leading-relaxed">
                We are available for emergency calls 24/7. For standard quotes, we usually respond within 2 hours during business days.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-accent-500 mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-blue-300 mb-1">Phone</p>
                    <p className="font-semibold text-lg">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-accent-500 mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-blue-300 mb-1">Email</p>
                    <p className="font-semibold">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-accent-500 mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-blue-300 mb-1">Service Area</p>
                    <p className="font-semibold">Waterbury & Local Area</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-accent-500 mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-blue-300 mb-1">Hours</p>
                    <p className="font-semibold">Mon-Fri: 7am - 6pm</p>
                    <p className="font-semibold">24/7 Emergency</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-blue-800">
               <p className="text-sm text-blue-300 italic">"Excellent service every time." - A happy customer</p>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-lg border border-slate-100"
          >
            {isSubmitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center p-10">
                 <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                   <Phone className="w-10 h-10 text-green-600" />
                 </div>
                 <h4 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h4>
                 <p className="text-slate-600">Thanks {formState.name}, we'll be in touch shortly to discuss your plumbing needs.</p>
                 <button onClick={() => setIsSubmitted(false)} className="mt-8 text-primary-600 font-semibold hover:underline">Send another request</button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                      placeholder="07700 900000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Service Needed</label>
                    <select 
                      id="service" 
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    >
                      <option>General Plumbing</option>
                      <option>Emergency</option>
                      <option>Blocked Drain</option>
                      <option>Leaking Tap/Toilet</option>
                      <option>Boiler Service/Repair</option>
                      <option>Renovation Quote</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-slate-700 mb-2">Urgency</label>
                    <select 
                      id="urgency" 
                      name="urgency"
                      value={formState.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    >
                      <option value="low">Flexible (This week)</option>
                      <option value="medium">Soon (Tomorrow)</option>
                      <option value="high">Urgent (Today/Now)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Description of Issue</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    placeholder="Briefly describe what's happening..."
                  ></textarea>
                </div>

                <div className="pt-2">
                  <CTAButton type="submit" fullWidth variant="primary">
                    Get Free Quote
                  </CTAButton>
                  <p className="text-xs text-slate-400 text-center mt-4">
                    Your details are kept strictly confidential. No spam.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;