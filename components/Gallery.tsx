import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
    alt: "Modern Bathroom Renovation",
    category: "Bathroom Fit-out"
  },
  {
    src: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop",
    alt: "Kitchen Sink Installation",
    category: "Kitchens"
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop",
    alt: "Boiler Maintenance",
    category: "Heating"
  },
  {
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1000&auto=format&fit=crop",
    alt: "Underfloor Heating",
    category: "Heating"
  },
  {
    src: "https://images.unsplash.com/photo-1631612476595-5c179c3395b8?q=80&w=1000&auto=format&fit=crop",
    alt: "Shower Installation",
    category: "Showers"
  },
  {
    src: "https://images.unsplash.com/photo-1603099710343-44026da7d634?q=80&w=1000&auto=format&fit=crop",
    alt: "Copper Piping Work",
    category: "Repairs"
  }
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary-600 font-bold tracking-wide uppercase text-sm mb-3">Our Work</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Recent Projects</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Take a look at some of our recent installations and repairs across Waterbury. We take pride in clean, tidy, and professional workmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-md"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-4 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-white font-bold text-lg mb-1">{img.category}</p>
                  <p className="text-slate-200 text-sm">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;