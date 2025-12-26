import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Car, 
  Home, 
  ArrowRight, 
  ChevronRight,
  Phone,
  MapPin,
  MessageSquare,
  Instagram,
  Briefcase,
  Award,
  Zap
} from 'lucide-react';
import { DNAStrand } from '../components/DNAStrand';
import { FloatingCard } from '../components/FloatingCard';
import { ParallaxSection } from '../components/ParallaxSection';

// Company Information from Instagram Bio
const companyInfo = {
  name: "Line Age Ltd",
  description: "A leading provider of electronic gadgets, car sales, and real estate services.",
  phone: "0972004703",
  location: "Lusaka town, Lusaka, Zambia",
  social: {
    instagram: {
      handle: "@line_age_ltd",
      posts: "1,328",
      followers: "1,987",
      following: "2,028"
    }
  },
  categories: ["Business Service", "Electronics", "Automotive", "Real Estate"]
};

const contactMethods = [
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    description: "Call or message us directly",
    value: companyInfo.phone,
    action: `tel:${companyInfo.phone}`,
    color: "from-green-500 to-emerald-600",
    delay: 0.1
  },
  {
    icon: MessageSquare,
    title: "Business Inquiries",
    description: "Service information & quotes",
    value: "Available 24/7",
    action: "/contact",
    color: "from-blue-500 to-cyan-600",
    delay: 0.2
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Visit our headquarters",
    value: companyInfo.location,
    action: "https://maps.google.com",
    color: "from-orange-500 to-amber-600",
    delay: 0.3
  },
  {
    icon: Instagram,
    title: "Instagram",
    description: "Follow our updates",
    value: companyInfo.social.instagram.handle,
    action: "https://instagram.com/line_age_ltd",
    color: "from-purple-500 to-pink-600",
    delay: 0.4
  }
];

const businessDivisions = [
  {
    name: 'Electronics Division',
    tagline: 'Electronic Gadgets & Tech',
    icon: Cpu,
    image: 'https://img.freepik.com/free-psd/close-up-silver-laptop-isolated_23-2151868994.jpg?t=st=1766703756~exp=1766707356~hmac=9a9ef64803c58a9c95e563d3ef6e4156548a0922cbbf49672d57462b1d082c9b',
    color: 'from-blue-500 to-cyan-500',
    path: '/electronics',
    services: ['Smartphones', 'Laptops', 'Gaming', 'Accessories'],
    description: 'Latest gadgets and technology solutions'
  },
  {
    name: 'Automotive Division',
    tagline: 'Car Sales & Services',
    icon: Car,
    image: 'https://images.pexels.com/photos/100656/pexels-photo-100656.jpeg',
    color: 'from-red-500 to-orange-500',
    path: '/motors',
    services: ['New Vehicles', 'Pre-Owned', 'Financing', 'Delivery'],
    description: 'Complete automotive solutions'
  },
  {
    name: 'Real Estate Services',
    tagline: 'Property Consultation & Services',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop',
    color: 'from-emerald-500 to-green-500',
    path: '/real-estate',
    services: ['Consultation', 'Documentation', 'Valuation', 'Management'],
    description: 'Professional real estate services and consultation'
  }
];

// Only the established year stat remains
const stats = [
  { 
    icon: Award, 
    value: '2017', 
    label: 'Established', 
    description: 'Years of trusted service',
    color: 'text-purple-500' 
  },
];

export function HomePage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const controls = useAnimation();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <div className="pt-20 relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div 
            className="absolute inset-0 opacity-30"
            style={{ 
              backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`
            }}
          />
        </div>
        
        {/* Animated DNA Helix - Fixed positioning */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="relative w-full h-full">
            <DNAStrand />
          </div>
        </div>

        <div className="relative z-20 container-premium px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            {/* Company Tagline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-full mb-8 animate-pulse-soft"
            >
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wider">BUSINESS SERVICE</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {companyInfo.name}
            </h1>
            
            {/* Company Description */}
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              {companyInfo.description}
            </motion.p>

            {/* Contact Highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="inline-flex items-center gap-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl px-8 py-6 mb-12"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-400">Call or WhatsApp</p>
                  <p className="text-xl font-bold text-white">{companyInfo.phone}</p>
                </div>
              </div>
              <div className="hidden md:block w-px h-12 bg-gray-700/50"></div>
              <div className="hidden md:flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-lg font-medium text-white">{companyInfo.location}</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/contact"
                className="btn-primary group bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
              >
                <span className="flex items-center text-lg">
                  <Phone className="mr-3 w-5 h-5" />
                  Contact Us Now
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </Link>
              
              <Link
                to="/about"
                className="btn-secondary group border-gray-700 hover:border-blue-500 text-gray-300 hover:text-white"
              >
                <span className="flex items-center text-lg">
                  <Briefcase className="mr-2 w-5 h-5" />
                  About Our Services
                  <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 2.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-cyan-400/60 font-light tracking-widest">EXPLORE</p>
            <div className="w-5 h-8 border border-cyan-400/30 rounded-full flex justify-center">
              <div className="w-px h-3 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full mt-2" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Information Section */}
      <section className="section-spacing bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="divider-accent mb-8" />
            <h2 className="heading-section mb-6 text-white">
              Get In <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="body-large max-w-2xl mx-auto text-gray-400">
              Multiple ways to connect with our team for inquiries and services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <FloatingCard key={method.title} delay={method.delay}>
                <a
                  href={method.action}
                  target={method.action.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="glass-panel h-full p-8 hover:border-blue-500/30 transition-all duration-500">
                    <div className="flex flex-col items-center text-center">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <method.icon className="w-8 h-8 text-white" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-display font-semibold mb-2 text-white">
                        {method.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">{method.description}</p>
                      <p className="text-lg font-medium text-white bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </a>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Business Divisions Section */}
      <ParallaxSection speed={0.05}>
        <section ref={ref} className="section-spacing relative">
          <div className="container-premium">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <div className="divider-accent mb-8" />
              <h2 className="heading-section mb-6 text-white">
                Our <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Business Divisions</span>
              </h2>
              <p className="body-large max-w-2xl mx-auto text-gray-400">
                Three specialized divisions serving all your needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {businessDivisions.map((division, index) => (
                <FloatingCard key={division.name} delay={index * 0.2} distance={15}>
                  <Link
                    to={division.path}
                    className="block group relative h-full"
                  >
                    <div className="card-premium h-full">
                      {/* Image Container */}
                      <div className="card-image-container">
                        <img
                          src={division.image}
                          alt={division.name}
                          className="card-image"
                          loading="lazy"
                        />
                        <div className="card-overlay" />
                        <div className="absolute top-6 left-6">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${division.color} backdrop-blur-sm border border-white/10 p-2.5`}>
                            <division.icon className="w-full h-full text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 text-left">
                          <span className="badge-elegant text-xs bg-gray-800/80 text-gray-300">{division.tagline}</span>
                          <h3 className="heading-card text-white mt-2 mb-1">{division.name}</h3>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        <p className="body-regular mb-6 text-gray-300">{division.description}</p>
                        
                        {/* Services */}
                        <div className="mb-8">
                          <div className="flex flex-wrap gap-2">
                            {division.services.map((service, i) => (
                              <span key={i} className="badge-elegant text-xs bg-gray-800 text-gray-300">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="flex items-center justify-between pt-6 border-t border-blue-500/20">
                          <span className="text-sm font-medium bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:to-cyan-500 transition-all">
                            Explore Division
                          </span>
                          <ChevronRight className="w-5 h-5 text-blue-400 group-hover:text-cyan-400 group-hover:translate-x-2 transition-all duration-300" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </FloatingCard>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Stats Section - Now with just one stat */}
      <section className="section-spacing bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="divider-accent mb-8" />
            <h2 className="heading-section mb-6 text-white">
              Our <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Legacy</span>
            </h2>
            <p className="body-large max-w-2xl mx-auto text-gray-400">
              Building trust and excellence since 2017
            </p>
          </motion.div>

          {/* Single centered stat */}
          <div className="flex justify-center">
            <div className="max-w-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="glass-panel p-12 hover:border-purple-500/30 transition-all duration-500">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-2xl bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 p-5 mb-6">
                      <Award className="w-full h-full text-purple-500" />
                    </div>
                    <div className="text-6xl font-bold mb-4 text-purple-500">
                      {stats[0].value}
                    </div>
                    <p className="text-2xl font-semibold text-white mb-3">{stats[0].label}</p>
                    <p className="text-lg text-gray-400">{stats[0].description}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-spacing relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop"
            alt="Corporate Headquarters"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/95" />
        </div>

        <div className="relative z-10 container-premium text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="max-w-3xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 badge-elegant mb-8 bg-gradient-to-r from-blue-600 to-cyan-500"
            >
              <Zap className="w-4 h-4 text-white" />
              <span className="text-xs tracking-widest text-white">READY TO SERVE YOU</span>
            </motion.div>

            <h2 className="heading-section mb-8 text-white">
              Your Trusted Partner for{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                All Your Needs
              </span>
            </h2>
            
            <p className="body-large mb-12 text-gray-300">
              From electronics to automobiles and real estate services, we provide comprehensive 
              solutions with exceptional service. Contact us today to experience the 
              Line Age difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact" className="btn-primary group bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                <span className="flex items-center">
                  <Phone className="mr-3 w-5 h-5" />
                  Call Now: {companyInfo.phone}
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </Link>
              
              <Link to="/contact" className="btn-secondary group border-gray-700 hover:border-blue-500">
                <span className="flex items-center">
                  <MessageSquare className="mr-3 w-5 h-5" />
                  WhatsApp Message
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}