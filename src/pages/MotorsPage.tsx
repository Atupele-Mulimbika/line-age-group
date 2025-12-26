import React from 'react'
import { motion } from 'framer-motion'
import { 
  Car, 
  Shield, 
  Users, 
  Award, 
  ArrowRight,
  DollarSign,
  CreditCard,
  Truck,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react'
import { FloatingCard } from '../components/FloatingCard'
import { PageTransition } from '../components/PageTransition'
import { Link } from 'react-router-dom'

const services = [
  {
    name: 'New Vehicle Sales',
    type: 'Sales Department',
    icon: Car,
    image: 'https://images.unsplash.com/photo-1621622950414-4b7c812b4546?q=80&w=2070&auto=format&fit=crop',
    description: 'Latest models from top brands with full warranties and available for viewing',
    features: ['Brand New Models', 'Factory Warranty', 'Available for Viewing', 'Latest Features'],
    details: ['All Makes & Models', 'Color Options', 'Specification Details', 'Availability Inquiry']
  },
  {
    name: 'Pre-Owned Vehicle Sales',
    type: 'Certified Sales',
    icon: Car,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop',
    description: 'Certified pre-owned vehicles with rigorous inspections and available for inquiry',
    features: ['Certified Pre-Owned', 'Multi-Point Inspection', 'Available for Inquiry', 'Condition Details'],
    details: ['Vehicle Information', 'Condition Report', 'Availability Check', 'Inspection Details']
  },
  {
    name: 'Vehicle Financing',
    type: 'Financial Services',
    icon: CreditCard,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1911&auto=format&fit=crop',
    description: 'Financing information and consultation services for your vehicle purchase',
    features: ['Financing Information', 'Consultation Services', 'Rate Inquiry', 'Application Guidance'],
    details: ['Loan Information', 'Rate Details', 'Application Process', 'Consultation Available']
  },
  {
    name: 'Vehicle Delivery',
    type: 'Customer Service',
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1974&auto=format&fit=crop',
    description: 'Delivery service information and coordination for your convenience',
    features: ['Delivery Information', 'Service Coordination', 'Area Coverage', 'Schedule Inquiry'],
    details: ['Service Areas', 'Coordination Process', 'Timing Details', 'Arrangement Inquiry']
  }
]

const stats = [
  { icon: Award, value: '25+', label: 'Years Experience', color: 'text-corporate-sky' },
  { icon: Users, value: '10k+', label: 'Satisfied Clients', color: 'text-corporate-teal' },
  { icon: Shield, value: 'Warranty', label: 'Available', color: 'text-corporate-blue' },
  { icon: DollarSign, value: 'Financing', label: 'Options Available', color: 'text-accent-gold' },
]

export function MotorsPage() {
  return (
    <PageTransition>
      <div className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://carsguide-res.cloudinary.com/image/upload/c_fit,h_841,w_1490,f_auto,t_cg_base/v1/editorial/2018-Toyota-HiLux-SR5-ute-white-1200x800-%281%29.jpg"
              alt="Line-Age Motors"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-corporate-navy/90 via-corporate-navy/70 to-corporate-navy/90" />
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          </div>
          
          <div className="relative z-10 container-premium px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-corporate-blue to-corporate-teal p-3.5">
                  <Car className="w-full h-full text-white" />
                </div>
                <span className="text-lg font-display font-medium text-corporate-sky tracking-wider">LINE-AGE MOTORS</span>
              </div>
              
              <h1 className="heading-display mb-8">
                <span className="gradient-text-blue">
                  Automotive Services
                </span>
              </h1>
              
              <p className="body-hero mb-12 max-w-2xl">
                Professional automotive services including sales consultation, financing information, 
                and delivery coordination. Contact us for detailed information and personalized service.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    <Phone className="mr-3 w-5 h-5" />
                    Contact Sales Department
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <Link to="/contact" className="btn-secondary group">
                  <span className="flex items-center">
                    <Mail className="mr-3 w-5 h-5" />
                    Request Information
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="section-spacing">
          <div className="container-premium">
            <div className="grid md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <FloatingCard key={stat.label} delay={index * 0.1}>
                  <div className="glass-panel p-8 text-center hover:border-corporate-sky/30 transition-all duration-500 h-full">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${stat.color}/10 backdrop-blur-sm border border-current/20 p-4`}>
                      <stat.icon className={`w-full h-full ${stat.color}`} />
                    </div>
                    <div className={`text-3xl font-serif font-light mb-2 ${stat.color}`}>
                      {stat.value}
                    </div>
                    <p className="text-sm text-slate-gray">{stat.label}</p>
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-spacing bg-gradient-to-b from-transparent to-charcoal/20">
          <div className="container-premium">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="divider-accent mb-8" />
              <h2 className="heading-section mb-6">
                Our <span className="gradient-text-blue">Automotive Services</span>
              </h2>
              <p className="body-large max-w-2xl mx-auto">
                Professional consultation and information services for all your automotive needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <FloatingCard key={service.name} delay={index * 0.1}>
                  <div className="card-premium h-full">
                    {/* Image Container */}
                    <div className="card-image-container">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="card-image"
                        loading="lazy"
                      />
                      <div className="card-overlay" />
                      <div className="absolute top-6 left-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-corporate-blue/20 to-corporate-teal/10 backdrop-blur-sm border border-white/10 p-2.5">
                          <service.icon className="w-full h-full text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 text-left">
                        <span className="badge-elegant text-xs">{service.type}</span>
                        <h3 className="heading-card text-white mt-2 mb-1">{service.name}</h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <p className="body-regular mb-6 text-sm">{service.description}</p>
                      
                      {/* Features */}
                      <div className="mb-6">
                        <div className="space-y-2">
                          {service.features.map((feature, i) => (
                            <div key={i} className="flex items-center text-sm text-pearl-gray">
                              <div className="w-1.5 h-1.5 rounded-full bg-corporate-sky mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link 
                        to="/contact" 
                        className="btn-secondary w-full group"
                      >
                        <span className="flex items-center justify-center">
                          <MessageSquare className="mr-2 w-4 h-4" />
                          Inquire About Service
                        </span>
                      </Link>
                    </div>
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-spacing relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1974&auto=format&fit=crop"
              alt="Contact Line-Age Motors"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-corporate-navy/90 via-corporate-navy/80 to-corporate-navy/90" />
          </div>

          <div className="relative z-10 container-premium text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 badge-elegant mb-8">
                <Phone className="w-4 h-4" />
                <span className="text-xs tracking-widest">CONTACT FOR INFORMATION</span>
              </div>

              <h2 className="heading-section mb-8 text-white">
                Get <span className="gradient-text-blue">
                  Detailed Information
                </span>
              </h2>
              
              <p className="body-large mb-12 text-pearl-gray/80">
                For detailed information about our automotive services, availability, 
                financing options, or delivery coordination, please contact our team directly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    <Phone className="mr-3 w-5 h-5" />
                    Call Sales Department
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <Link to="/contact" className="btn-secondary group">
                  <span className="flex items-center">
                    <Mail className="mr-3 w-5 h-5" />
                    Email for Information
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}