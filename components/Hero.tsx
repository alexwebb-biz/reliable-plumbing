import React from 'react';
import { motion } from 'framer-motion';
import CTAButton from './CTAButton';
import { CheckCircle, Award, PenTool } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=2574&auto=format&fit=crop" 
          alt="Professional Plumber" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/80 bg-gradient-to-r from-slate-900/95 to-slate-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1.5 mb-6 bg-primary-600/20 border border-primary-500/30 rounded-full">
              <span className="text-primary-300 font-semibold text-sm tracking-wide uppercase">Voted #1 in Waterbury</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Plumbing Problems? <br />
              <span className="text-primary-400">Consider it Sorted.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-xl">
              From dripping taps to full bathroom fit-outs, our Gas Safe engineers provide fast, honest, and reliable service. 24/7 Emergency support available.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <CTAButton variant="primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Get a Free Quote
              </CTAButton>
              <CTAButton variant="outline" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                View Services
              </CTAButton>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-yellow-500 w-5 h-5" />
                <span className="text-white">Gas Safe Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500 w-5 h-5" />
                <span>Upfront Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500 w-5 h-5" />
                <span>Fully Insured</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;