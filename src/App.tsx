import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  MapPin, 
  Zap, 
  Droplets, 
  Camera, 
  Wrench,
  ChevronRight
} from 'lucide-react';
import { Header, Footer, StickyCallButton, LeadForm, ReviewCard, SEO } from './components';
import { SERVICES, LOCATIONS, BLOG_POSTS, PHONE_NUMBER, PHONE_HREF } from './constants';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- HOME PAGE ---
const Home = () => {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Southwark Drain Rescue",
    "image": "https://picsum.photos/seed/van/800/600",
    "@id": "",
    "url": "https://emergencydrainage-plumbing.netlify.app",
    "telephone": PHONE_NUMBER,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Southwark",
      "addressLocality": "London",
      "addressRegion": "Greater London",
      "postalCode": "SE1",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.5033,
      "longitude": -0.0794
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <div className="flex flex-col">
      <SEO 
        title="Emergency Blocked Drains Southwark | 24/7 Response" 
        description="Need an emergency plumber or drain clearance in Southwark? We arrive in 60 minutes. 24/7 service, fixed prices, no call-out fee. Call 0208 123 4567."
        schema={homeSchema}
      />
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center pt-12 pb-24 px-6 md:px-12 bg-gradient-to-br from-blue-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 z-10"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full font-bold text-sm">
              <Zap size={16} className="text-blue-600" />
              <span>Southwark's #1 Emergency Drainage</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-blue-950 leading-[1.1] tracking-tight">
              Blocked Drain in <span className="text-blue-600">Southwark?</span>
            </h1>
            <p className="text-xl text-gray-600 font-medium leading-relaxed max-w-xl">
              We arrive in <span className="text-red-600 font-black">60 Minutes</span>. 24/7 emergency service with no hidden fees and fixed price guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-red-700 active:scale-95 transition-all"
              >
                <Phone size={24} fill="currentColor" />
                CALL NOW
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-3 bg-white text-blue-900 border-2 border-blue-100 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all"
              >
                GET A QUOTE
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="font-bold text-gray-700">Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="font-bold text-gray-700">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="font-bold text-gray-700">Licensed Experts</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -z-10"></div>
            <img
              src="https://picsum.photos/seed/london-plumbing-van-shard/800/600"
              alt="Southwark Drain Rescue emergency response van on a London street with the Shard in the background"
              className="rounded-[40px] shadow-2xl border-8 border-white w-full object-cover aspect-video"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4 mb-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                </div>
              </div>
              <p className="font-black text-blue-950">500+ Happy Customers</p>
              <p className="text-xs text-gray-500">In Southwark this month</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-3 font-black text-2xl text-gray-400">
            <ShieldCheck size={32} />
            TRUSTED
          </div>
          <div className="flex items-center gap-3 font-black text-2xl text-gray-400">
            <CheckCircle2 size={32} />
            LICENSED
          </div>
          <div className="flex items-center gap-3 font-black text-2xl text-gray-400">
            <Zap size={32} />
            INSURED
          </div>
          <div className="flex items-center gap-3 font-black text-2xl text-gray-400">
            <Clock size={32} />
            24/7 SERVICE
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Simple, fast, and transparent process to get your drains fixed today.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-blue-100 -translate-y-1/2 -z-10"></div>
            
            {[
              { step: '01', title: 'Call Us', desc: 'Call our 24/7 emergency line or request a callback.', icon: Phone },
              { step: '02', title: 'We Arrive', desc: 'Our local expert arrives at your door within 60 minutes.', icon: Zap },
              { step: '03', title: 'Drain Fixed', desc: 'We clear the blockage and ensure everything is flowing.', icon: CheckCircle2 },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 text-center space-y-4 hover:-translate-y-2 transition-transform">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200">
                  <item.icon size={36} />
                </div>
                <span className="text-blue-600 font-black text-sm tracking-widest uppercase">Step {item.step}</span>
                <h3 className="text-2xl font-black text-blue-950">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 leading-tight">
              Real Results, <span className="text-blue-600">Every Time.</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We don't just clear the surface. We use advanced CCTV and jetting technology to ensure your drains are as good as new.
            </p>
            <ul className="space-y-4">
              {[
                'Full structural integrity checks',
                'High-pressure cleaning included',
                'Root removal specialists',
                'Detailed CCTV reports provided'
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-gray-800">
                  <div className="bg-green-100 p-1 rounded-full">
                    <CheckCircle2 className="text-green-600" size={18} />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
            <Link
              to="/services/cctv-surveys"
              className="inline-flex items-center gap-2 text-blue-600 font-black text-lg hover:gap-4 transition-all"
            >
              Learn about CCTV Surveys <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/blocked-sewer-pipe/400/500" alt="Blocked drain before cleaning" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase">Before</div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/clean-sewer-pipe/400/500" alt="Clean drain after professional clearance" className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase">After</div>
              </div>
            </div>
            <div className="pt-12">
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/plumber-at-work/400/800" alt="Southwark Drain Rescue engineer at work" className="w-full h-[450px] object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase">Our Team</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 md:px-12 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black">Expert Services</h2>
              <p className="text-blue-200/70 max-w-xl text-lg">Comprehensive drainage and plumbing solutions for Southwark homes and businesses.</p>
            </div>
            <Link to="/services" className="bg-white text-blue-950 px-8 py-4 rounded-2xl font-black hover:bg-blue-50 transition-all">
              VIEW ALL SERVICES
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="bg-white/5 border border-white/10 p-8 rounded-[32px] hover:bg-white/10 transition-all group"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4">{service.title}</h3>
                <p className="text-blue-100/60 leading-relaxed mb-6">{service.description}</p>
                <div className="flex items-center gap-2 text-blue-400 font-bold group-hover:gap-4 transition-all">
                  Read More <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-yellow-400 mb-4">
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 text-lg">Rated 4.9/5 based on 500+ reviews in Southwark.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReviewCard
              name="Sarah Johnson"
              location="Borough, SE1"
              text="Cleared my blocked drain in SE1 in 45 minutes. Highly recommend! Very professional and clean."
            />
            <ReviewCard
              name="Mark Thompson"
              location="Peckham, SE15"
              text="Emergency response was incredible. They arrived at 2am and fixed a burst pipe within the hour."
            />
            <ReviewCard
              name="Emily Davis"
              location="Dulwich, SE21"
              text="Used them for a CCTV survey. The report was very detailed and helped us negotiate our house purchase."
            />
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 leading-tight">
              Ready to <span className="text-blue-600">Get Started?</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Fill out the form and we'll call you back within 15 minutes. Or call our emergency line for immediate assistance.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                  <Phone size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Call 24/7</p>
                  <p className="text-2xl font-black text-blue-950">{PHONE_NUMBER}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-4 rounded-2xl text-green-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Guarantee</p>
                  <p className="text-2xl font-black text-blue-950">Fixed Price, No Hidden Fees</p>
                </div>
              </div>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      {/* Locations List Section */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-blue-950 mb-12 text-center">Areas We Cover in Southwark</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                to={`/locations/${loc.id}`}
                className="bg-white p-4 rounded-xl text-center font-bold text-gray-700 hover:text-blue-600 hover:shadow-md transition-all border border-gray-100"
              >
                {loc.postcode}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// --- SERVICE PAGE TEMPLATE ---
const ServicePage = () => {
  const { id } = useParams();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <div className="p-24 text-center font-black text-3xl">Service Not Found</div>;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Southwark Drain Rescue"
    },
    "areaServed": "Southwark",
    "description": service.longDescription
  };

  return (
    <div className="flex flex-col">
      <SEO 
        title={`${service.title} Southwark | Professional Drainage`}
        description={`Professional ${service.title.toLowerCase()} in Southwark. ${service.description} 24/7 emergency response, licensed experts.`}
        canonical={`/services/${service.id}`}
        schema={serviceSchema}
      />
      <section className="bg-blue-950 text-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Link to="/services" className="text-blue-400 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              <ArrowRight size={18} className="rotate-180" /> Back to Services
            </Link>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">{service.title}</h1>
            <p className="text-xl text-blue-100/70 leading-relaxed max-w-xl">{service.longDescription}</p>
            <div className="flex flex-wrap gap-4">
              {service.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full font-bold text-sm">
                  <CheckCircle2 size={16} className="text-blue-400" />
                  {f}
                </div>
              ))}
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-red-700 transition-all"
            >
              <Phone size={24} fill="currentColor" />
              CALL NOW
            </a>
          </div>
          <div className="relative">
            <img
              src={`https://picsum.photos/seed/plumbing-${service.id}/800/600`}
              alt={`${service.title} service being performed by Southwark Drain Rescue`}
              className="rounded-[40px] shadow-2xl border-8 border-white/10 w-full object-cover aspect-video"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="prose prose-lg prose-blue max-w-none">
            <h2 className="text-4xl font-black text-blue-950 mb-6">Why Choose Us for {service.title}?</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              At Southwark Drain Rescue, we specialize in {service.title.toLowerCase()} across the entire Southwark area. Our team of licensed professionals is equipped with the latest technology to handle any drainage issue efficiently.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Whether it's a minor domestic blockage or a major commercial drainage emergency, we provide a fast, reliable service with a fixed price guarantee. We pride ourselves on our 60-minute arrival time and our commitment to customer satisfaction.
            </p>
          </div>
          
          <div className="bg-gray-50 p-12 rounded-[40px] border border-gray-100">
            <h3 className="text-3xl font-black text-blue-950 mb-8 text-center">Our {service.title} Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Diagnosis', desc: 'We use advanced tools to identify the exact cause of the problem.' },
                { title: 'Clearance', desc: 'Using high-pressure jetting or specialized tools, we clear the issue.' },
                { title: 'Verification', desc: 'We verify the flow and ensure the problem won\'t return.' },
              ].map((step, i) => (
                <div key={i} className="text-center space-y-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto font-black text-xl">
                    {i + 1}
                  </div>
                  <h4 className="text-xl font-bold text-blue-950">{step.title}</h4>
                  <p className="text-gray-500">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-blue-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-blue-950">Get a Quote for {service.title}</h2>
            <p className="text-lg text-gray-600">Our experts are standing by to help you with your drainage needs. Request a callback now.</p>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-md border border-gray-100">
              <div className="bg-red-600 p-4 rounded-2xl text-white">
                <Phone size={24} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Emergency Line</p>
                <p className="text-2xl font-black text-blue-950">{PHONE_NUMBER}</p>
              </div>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
};

// --- LOCATION PAGE TEMPLATE ---
const LocationPage = () => {
  const { id } = useParams();
  const location = LOCATIONS.find(l => l.id === id);

  if (!location) return <div className="p-24 text-center font-black text-3xl">Location Not Found</div>;

  return (
    <div className="flex flex-col">
      <SEO 
        title={`Emergency Drains ${location.name} ${location.postcode} | 24/7 Service`}
        description={`Need an emergency plumber in ${location.name}? Southwark Drain Rescue provides 24/7 drainage services in ${location.postcode}. 60-minute response time.`}
        canonical={`/locations/${location.id}`}
      />
      <section className="bg-blue-900 text-white py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-800 skew-x-12 translate-x-1/2 -z-0 opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <Link to="/locations" className="text-blue-300 font-bold flex items-center gap-2 mb-8">
            <ArrowRight size={18} className="rotate-180" /> All Locations
          </Link>
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Emergency Drains in <span className="text-blue-400">{location.name} ({location.postcode})</span>
          </h1>
          <p className="text-2xl text-blue-100/80 max-w-2xl leading-relaxed mb-12">
            24/7 rapid response drainage and plumbing services across {location.name}. We arrive in 60 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-red-700 transition-all"
            >
              <Phone size={24} fill="currentColor" />
              CALL NOW
            </a>
            <div className="flex items-center gap-4 bg-white/10 px-8 py-5 rounded-2xl border border-white/20">
              <Clock className="text-blue-400" size={24} />
              <span className="font-bold text-xl">60 Min Response</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-blue-950">Local Drainage Experts in {location.postcode}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              If you're facing a drainage emergency in {location.name}, Southwark Drain Rescue is your local, reliable choice. We know the {location.postcode} area intimately, allowing us to navigate quickly and arrive at your property within the hour.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our vans are fully equipped with high-pressure water jetting machines and HD CCTV survey equipment, meaning we can diagnose and fix most problems on the very first visit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICES.map(s => (
                <div key={s.id} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <s.icon size={20} className="text-blue-600" />
                  <span className="font-bold text-gray-800">{s.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-blue-50 p-8 rounded-[40px] border border-blue-100">
              <h3 className="text-2xl font-black text-blue-950 mb-6">Why {location.postcode} Residents Trust Us</h3>
              <ul className="space-y-4">
                {[
                  'Local engineers based near ' + location.name,
                  'No call-out charges for ' + location.postcode,
                  'Fixed prices agreed upfront',
                  'Available 24 hours, 365 days a year',
                  'Fully insured and guaranteed work'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 font-bold text-gray-700">
                    <CheckCircle2 className="text-green-600 mt-1 flex-shrink-0" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <ReviewCard
              name="Sarah L."
              location={location.name}
              text={`Excellent service in ${location.postcode}. Arrived within 40 minutes and cleared the drain quickly. Very polite engineer.`}
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-black text-blue-950">Need Help in {location.name}?</h2>
          <p className="text-xl text-gray-600">Don't wait for the problem to get worse. Call our emergency line now.</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-4 bg-blue-900 text-white px-12 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:bg-blue-800 transition-all"
          >
            <Phone size={32} fill="currentColor" />
            {PHONE_NUMBER}
          </a>
        </div>
      </section>
    </div>
  );
};

// --- BLOG PAGE ---
const Blog = () => {
  return (
    <div className="py-24 px-6 md:px-12 bg-gray-50">
      <SEO 
        title="Drainage & Plumbing Blog | Southwark Drain Rescue"
        description="Expert tips, news, and advice on drainage and plumbing from the Southwark Drain Rescue team. Learn how to prevent blockages and handle emergencies."
        canonical="/blog"
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-black text-blue-950">Drainage & Plumbing Blog</h1>
          <p className="text-xl text-gray-600">Expert tips, news, and advice from the Southwark Drain Rescue team.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-[32px] overflow-hidden shadow-xl hover:-translate-y-2 transition-all border border-gray-100 group"
            >
              <img
                src={`https://picsum.photos/seed/blog-${post.id}/600/400`}
                alt={`Article: ${post.title}`}
                className="w-full h-56 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-8 space-y-4">
                <p className="text-blue-600 font-bold text-sm tracking-widest uppercase">{post.date}</p>
                <h2 className="text-2xl font-black text-blue-950 group-hover:text-blue-600 transition-colors">{post.title}</h2>
                <p className="text-gray-500 leading-relaxed line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all pt-4">
                  Read Article <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const BlogPost = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) return <div className="p-24 text-center font-black text-3xl">Post Not Found</div>;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "Southwark Drain Rescue"
    }
  };

  return (
    <div className="py-24 px-6 md:px-12 bg-white">
      <SEO 
        title={`${post.title} | Southwark Drain Rescue Blog`}
        description={post.excerpt}
        canonical={`/blog/${post.id}`}
        schema={articleSchema}
      />
      <article className="max-w-3xl mx-auto space-y-12">
        <Link to="/blog" className="text-blue-600 font-bold flex items-center gap-2">
          <ArrowRight size={18} className="rotate-180" /> Back to Blog
        </Link>
        <div className="space-y-6">
          <p className="text-blue-600 font-bold tracking-widest uppercase">{post.date}</p>
          <h1 className="text-5xl font-black text-blue-950 leading-tight">{post.title}</h1>
        </div>
        <img
          src={`https://picsum.photos/seed/blog-hero-${post.id}/1200/600`}
          alt={`Featured image for blog post: ${post.title}`}
          className="w-full rounded-[40px] shadow-2xl"
          referrerPolicy="no-referrer"
        />
        <div className="prose prose-xl prose-blue max-w-none text-gray-700 leading-relaxed">
          {post.content}
        </div>
        <div className="bg-blue-50 p-12 rounded-[40px] border border-blue-100 text-center space-y-6">
          <h3 className="text-2xl font-black text-blue-950">Need Emergency Help?</h3>
          <p className="text-lg text-gray-600">Our experts are available 24/7 across Southwark.</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-4 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-red-700 transition-all"
          >
            <Phone size={24} fill="currentColor" />
            {PHONE_NUMBER}
          </a>
        </div>
      </article>
    </div>
  );
};

// --- OTHER PAGES ---
const About = () => (
  <div className="py-24 px-6 md:px-12 max-w-4xl mx-auto space-y-12">
    <SEO 
      title="About Us | Southwark Drain Rescue"
      description="Learn about Southwark Drain Rescue, your local drainage and plumbing experts. We provide 24/7 emergency services with a 60-minute response time."
      canonical="/about"
    />
    <h1 className="text-5xl font-black text-blue-950">About Southwark Drain Rescue</h1>
    <p className="text-xl text-gray-600 leading-relaxed">
      We are a locally owned and operated drainage and plumbing company dedicated to serving the Southwark community. With years of experience and a team of highly skilled engineers, we provide top-tier emergency services 24 hours a day, 7 days a week.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
        <h3 className="text-2xl font-black text-blue-950 mb-4">Our Mission</h3>
        <p className="text-gray-600">To provide the fastest, most reliable drainage solutions in Southwark, ensuring every customer receives exceptional service at a fair, fixed price.</p>
      </div>
      <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
        <h3 className="text-2xl font-black text-blue-950 mb-4">Our Vision</h3>
        <p className="text-gray-600">To be the first name Southwark residents think of when they face a drainage emergency, known for our 60-minute response and expert workmanship.</p>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="py-24 px-6 md:px-12 bg-gray-50">
    <SEO 
      title="Contact Us | Southwark Drain Rescue"
      description="Get in touch with Southwark Drain Rescue for emergency drainage and plumbing services. Call us 24/7 or request a callback through our form."
      canonical="/contact"
    />
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-8">
        <h1 className="text-5xl font-black text-blue-950">Contact Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Have a question or need emergency assistance? Our team is ready to help 24/7.
        </p>
        <div className="space-y-6">
          <div className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md border border-gray-100">
            <div className="bg-red-600 p-4 rounded-2xl text-white">
              <Phone size={32} fill="currentColor" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Emergency Line</p>
              <p className="text-3xl font-black text-blue-950">{PHONE_NUMBER}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md border border-gray-100">
            <div className="bg-blue-600 p-4 rounded-2xl text-white">
              <MapPin size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Service Area</p>
              <p className="text-2xl font-black text-blue-950">All Southwark Postcodes</p>
            </div>
          </div>
        </div>
      </div>
      <LeadForm />
    </div>
  </div>
);

const Privacy = () => (
  <div className="py-24 px-6 md:px-12 max-w-4xl mx-auto prose prose-lg prose-blue">
    <h1 className="text-5xl font-black text-blue-950">Privacy Policy</h1>
    <p>Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.</p>
    <h2>Information We Collect</h2>
    <p>We collect information you provide through our lead capture forms, such as your name, phone number, and address, to provide our services.</p>
    <h2>How We Use Your Information</h2>
    <p>We use your information solely to respond to your service requests and improve our customer experience. We do not sell your data to third parties.</p>
  </div>
);

const Terms = () => (
  <div className="py-24 px-6 md:px-12 max-w-4xl mx-auto prose prose-lg prose-blue">
    <h1 className="text-5xl font-black text-blue-950">Terms & Conditions</h1>
    <p>By using our services, you agree to the following terms.</p>
    <h2>Service Guarantee</h2>
    <p>We provide a fixed price guarantee for all standard drainage clearances. Any additional work required will be agreed upon before proceeding.</p>
    <h2>Emergency Response</h2>
    <p>While we aim for a 60-minute response time, this is subject to traffic and weather conditions. We will always keep you updated on our arrival time.</p>
  </div>
);

const ServicesList = () => (
  <div className="py-24 px-6 md:px-12 bg-gray-50">
    <SEO 
      title="Our Services | Professional Drainage Southwark"
      description="Explore our range of professional drainage and plumbing services in Southwark, including blocked drains, jetting, CCTV surveys, and emergency response."
      canonical="/services"
    />
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-black text-blue-950">Our Services</h1>
        <p className="text-xl text-gray-600">Professional drainage and plumbing solutions for every situation.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            to={`/services/${service.id}`}
            className="bg-white p-10 rounded-[40px] shadow-xl hover:-translate-y-2 transition-all border border-gray-100 group"
          >
            <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-blue-100">
              <service.icon size={40} />
            </div>
            <h2 className="text-3xl font-black text-blue-950 mb-4">{service.title}</h2>
            <p className="text-gray-500 leading-relaxed mb-8 text-lg">{service.description}</p>
            <div className="flex items-center gap-2 text-blue-600 font-black text-lg group-hover:gap-4 transition-all">
              Learn More <ArrowRight size={20} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const LocationsList = () => (
  <div className="py-24 px-6 md:px-12 bg-gray-50">
    <SEO 
      title="Areas We Serve | Southwark Drainage Coverage"
      description="Southwark Drain Rescue provides rapid 60-minute response drainage services across all Southwark postcode areas including SE1, SE5, SE15, and more."
      canonical="/locations"
    />
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-black text-blue-950">Areas We Serve</h1>
        <p className="text-xl text-gray-600">Rapid 60-minute response across all Southwark postcode areas.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {LOCATIONS.map((loc) => (
          <Link
            key={loc.id}
            to={`/locations/${loc.id}`}
            className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all border border-gray-100 flex items-center justify-between group"
          >
            <div>
              <p className="text-blue-600 font-black text-xl mb-1">{loc.postcode}</p>
              <h3 className="text-xl font-bold text-gray-800">{loc.name}</h3>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <ChevronRight size={24} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesList />} />
            <Route path="/services/:id" element={<ServicePage />} />
            <Route path="/locations" element={<LocationsList />} />
            <Route path="/locations/:id" element={<LocationPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
        <StickyCallButton />
      </div>
    </Router>
  );
}
