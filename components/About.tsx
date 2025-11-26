import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute top-4 left-4 w-full h-full border-4 border-primary-100 rounded-2xl z-0 transform -translate-x-4 -translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" 
              alt="Mike the Plumber" 
              className="rounded-2xl shadow-xl w-full h-auto relative z-10 object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg z-20 border border-slate-100 max-w-xs hidden md:block">
              <p className="font-bold text-4xl text-primary-600 mb-1">15+</p>
              <p className="text-slate-600 font-medium">Years of Trade Experience</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Your Local Plumbing Experts</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Hi, I'm Mike. I founded Reliable Plumbing Co with a simple mission: to bring trust back to the trade. We know that inviting a tradesperson into your home requires confidence that they'll be respectful, clean, and skilled.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              We aren't a big faceless franchise. We are a locally owned team that cares about our reputation in the neighbourhood. Whether it's a dripping tap or a full boiler replacement, we approach every job with the same level of dedication and integrity.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Gas Safe Registered</h4>
                <p className="text-sm text-slate-500">Fully licensed to work safely on gas appliances.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Satisfaction Guarantee</h4>
                <p className="text-sm text-slate-500">We don't leave until you are 100% happy.</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
               <div className="font-handwriting text-2xl text-slate-400 italic">Mike & The Team</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;