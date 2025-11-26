import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';
import TestimonialSlider from './components/TestimonialSlider';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import { TESTIMONIALS } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      
      <main>
        <Hero />
        
        <Services />

        {/* Quick Quote Banner */}
        <section className="bg-primary-700 py-16 text-white text-center">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-4">Need a Quick Estimate?</h2>
                <p className="text-primary-100 text-lg mb-8">
                  Use our intelligent pricing guide or call us directly. No call-out fees during business hours for local residents.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 flex-1 max-w-xs mx-auto sm:mx-0">
                    <p className="text-2xl font-bold mb-1">Standard</p>
                    <p className="text-sm opacity-80 mb-2">Taps & Toilet Repairs</p>
                    <p className="text-3xl font-bold text-accent-500">£60 - £120</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 flex-1 max-w-xs mx-auto sm:mx-0 ring-2 ring-accent-500">
                    <p className="text-2xl font-bold mb-1">Emergency</p>
                    <p className="text-sm opacity-80 mb-2">Burst Pipes (Out of Hours)</p>
                    <p className="text-3xl font-bold text-accent-500">£150+</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 flex-1 max-w-xs mx-auto sm:mx-0">
                    <p className="text-2xl font-bold mb-1">Boilers</p>
                    <p className="text-sm opacity-80 mb-2">Installation & Swap</p>
                    <p className="text-3xl font-bold text-accent-500">£1500+</p>
                  </div>
                </div>
            </div>
        </section>

        <About />

        <Gallery />
        
        <section id="testimonials" className="py-20 bg-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900">What Our Neighbours Say</h3>
            </div>
            <TestimonialSlider testimonials={TESTIMONIALS} />
          </div>
        </section>

        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;