import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Droplet } from 'lucide-react';
import { NAV_ITEMS, CONTACT_INFO } from '../constants';
import CTAButton from './CTAButton';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className={`p-2 rounded-lg ${isScrolled ? 'bg-primary-600' : 'bg-white'}`}>
              <Droplet className={`w-6 h-6 ${isScrolled ? 'text-white' : 'text-primary-600'}`} />
            </div>
            <span className={`ml-3 text-xl font-bold ${isScrolled ? 'text-slate-900' : 'text-white drop-shadow-md'}`}>
              Reliable<span className={isScrolled ? 'text-primary-600' : 'text-primary-200'}>Plumbing</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-accent-500 ${isScrolled ? 'text-slate-700' : 'text-white/90 hover:text-white'}`}
              >
                {item.label}
              </a>
            ))}
            <div className="hidden lg:flex items-center pl-4 border-l border-slate-200/20 ml-4">
              <Phone className={`w-4 h-4 mr-2 ${isScrolled ? 'text-primary-600' : 'text-white'}`} />
              <span className={`font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>{CONTACT_INFO.phone}</span>
            </div>
            <CTAButton variant={isScrolled ? 'primary' : 'primary'} className="ml-4 py-2 px-4 text-sm">
              Book Now
            </CTAButton>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full top-full left-0 border-t border-slate-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50 rounded-md border-b border-slate-50"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center justify-center text-slate-900 font-bold py-2">
                 <Phone className="w-5 h-5 mr-2 text-primary-600" />
                 {CONTACT_INFO.phone}
              </a>
              <CTAButton fullWidth onClick={() => setIsOpen(false)}>
                Book an Appointment
              </CTAButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;