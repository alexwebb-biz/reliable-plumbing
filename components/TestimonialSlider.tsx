import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((testimonial, idx) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: idx * 0.2 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-lg relative border border-slate-100"
        >
          <Quote className="absolute top-6 right-6 text-primary-100 w-12 h-12" />
          <div className="flex mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300"}
              />
            ))}
          </div>
          <p className="text-slate-700 italic mb-6 relative z-10">"{testimonial.text}"</p>
          <div>
            <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
            <p className="text-sm text-slate-500">{testimonial.location}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TestimonialSlider;