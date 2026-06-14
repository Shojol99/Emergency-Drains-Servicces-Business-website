import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Clock, ShieldCheck, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { PHONE_NUMBER, PHONE_HREF, SERVICES } from './constants';

export const SEO = ({ 
  title, 
  description, 
  canonical, 
  ogImage = "https://picsum.photos/seed/southwark-drain/1200/630",
  schema 
}: { 
  title: string, 
  description: string, 
  canonical?: string, 
  ogImage?: string,
  schema?: object 
}) => {
  const fullTitle = `${title} | Southwark Drain Rescue`;
  const siteUrl = "https://emergencydrainage-plumbing.netlify.app"; 
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonical} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* Schema Markup */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Locations', path: '/locations' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="w-full z-50">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold flex items-center justify-center gap-2">
        <Clock size={16} className="animate-pulse" />
        <span>24/7 EMERGENCY DRAINAGE SERVICE - WE ARRIVE IN 60 MINUTES</span>
      </div>

      {/* Main Header */}
      <nav className="bg-white border-b border-gray-100 py-3 px-4 md:px-8 flex items-center justify-between shadow-sm">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-blue-900 font-extrabold text-lg leading-tight tracking-tight">Southwark</span>
            <span className="text-red-600 font-bold text-sm leading-tight">Drain Rescue</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors ${
                location.pathname === link.path ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-full font-bold hover:bg-blue-800 transition-all shadow-md"
          >
            <Phone size={18} fill="currentColor" />
            <span>{PHONE_NUMBER}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-blue-900 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-[104px] left-0 w-full bg-white shadow-xl z-40 border-b border-gray-100"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-bold text-gray-800 hover:text-blue-600 py-2 border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={PHONE_HREF}
                className="mt-4 flex items-center justify-center gap-3 bg-red-600 text-white py-4 rounded-xl font-black text-xl shadow-lg active:scale-95 transition-transform"
              >
                <Phone size={24} fill="currentColor" />
                CALL NOW - {PHONE_NUMBER}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand & Trust */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-400" size={32} />
            <span className="text-2xl font-black tracking-tight">Southwark Drain Rescue</span>
          </div>
          <p className="text-blue-100/70 leading-relaxed">
            Your local drainage experts in Southwark. We provide fast, reliable, and affordable emergency services 24/7.
          </p>
          <div className="flex gap-4">
            <div className="bg-white/10 p-3 rounded-lg flex items-center gap-2">
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <span className="font-bold">4.9 Google</span>
            </div>
            <div className="bg-white/10 p-3 rounded-lg flex items-center gap-2">
              <ShieldCheck className="text-green-400" size={20} />
              <span className="font-bold text-sm">Fully Insured</span>
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold mb-6">Our Services</h3>
          <ul className="space-y-4">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`} className="text-blue-100/70 hover:text-white transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link to="/about" className="text-blue-100/70 hover:text-white">About Us</Link></li>
            <li><Link to="/blog" className="text-blue-100/70 hover:text-white">Latest News</Link></li>
            <li><Link to="/contact" className="text-blue-100/70 hover:text-white">Contact Us</Link></li>
            <li><Link to="/privacy" className="text-blue-100/70 hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-blue-100/70 hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-6">Contact Us</h3>
          <div className="space-y-6">
            <a href={PHONE_HREF} className="flex items-center gap-4 group">
              <div className="bg-red-600 p-3 rounded-full group-hover:scale-110 transition-transform">
                <Phone size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-blue-300 uppercase font-bold tracking-widest">Emergency Line</p>
                <p className="text-xl font-black">{PHONE_NUMBER}</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <div className="bg-blue-800 p-3 rounded-full">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs text-blue-300 uppercase font-bold tracking-widest">Available</p>
                <p className="font-bold">24 Hours / 7 Days</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-blue-100/40 text-sm">
        &copy; {new Date().getFullYear()} Southwark Drain Rescue. All rights reserved.
      </div>
    </footer>
  );
};

export const StickyCallButton = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full p-4 z-50 lg:hidden">
      <a
        href={PHONE_HREF}
        className="flex items-center justify-center gap-3 bg-red-600 text-white py-4 rounded-2xl font-black text-xl shadow-[0_10px_40px_rgba(220,38,38,0.4)] active:scale-95 transition-transform"
      >
        <Phone size={24} fill="currentColor" className="animate-bounce" />
        CALL NOW - 24/7
      </a>
    </div>
  );
};

export const LeadForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border-2 border-green-200 p-8 rounded-3xl text-center">
        <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="text-white" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-green-900 mb-2">Request Received!</h3>
        <p className="text-green-700">We'll call you back within 15 minutes.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-gray-100 space-y-4">
      <h3 className="text-2xl font-black text-blue-900 mb-2">Get a Free Quote</h3>
      <p className="text-gray-500 text-sm mb-6">Fast response guaranteed across Southwark.</p>
      
      <div className="space-y-4">
        <input
          required
          type="text"
          placeholder="Your Name"
          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <input
          required
          type="tel"
          placeholder="Phone Number"
          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <input
          required
          type="text"
          placeholder="Postcode (e.g. SE1)"
          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <select className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer">
          <option value="">Select Service Needed</option>
          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
          <option value="other">Other / Not Sure</option>
        </select>
        <textarea
          placeholder="Brief description (optional)"
          rows={3}
          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-200"
      >
        REQUEST CALL BACK
      </button>
      <p className="text-center text-xs text-gray-400 mt-4">
        By submitting, you agree to our privacy policy.
      </p>
    </form>
  );
};

export const ReviewCard = ({ name, location, text, rating = 5 }: { name: string, location: string, text: string, rating?: number }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-50">
      <div className="flex items-center gap-3 mb-4">
        <img 
          src={`https://i.pravatar.cc/150?u=${name}`} 
          alt={name} 
          className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
          referrerPolicy="no-referrer"
        />
        <div>
          <p className="font-bold text-gray-900 leading-tight">{name}</p>
          <p className="text-xs text-gray-500">{location}</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Star className="text-yellow-400 fill-yellow-400" size={14} />
          <span className="font-bold text-sm">5.0</span>
        </div>
      </div>
      <p className="text-gray-600 italic leading-relaxed">"{text}"</p>
      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600">
        <ShieldCheck size={14} />
        <span>Verified Customer</span>
      </div>
    </div>
  );
};
