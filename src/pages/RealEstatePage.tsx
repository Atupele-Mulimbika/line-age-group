import React from 'react'
import { motion } from 'framer-motion'
import { 
  Home, 
  Building, 
  MapPin, 
  Users, 
  Award, 
  Key, 
  Shield, 
  Search, 
  ArrowRight, 
  DollarSign, 
  Briefcase, 
  Building2, 
  Phone,  // Added this
  MessageSquare  // Added this
} from 'lucide-react'
import { FloatingCard } from '../components/FloatingCard'
import { PageTransition } from '../components/PageTransition'
import { Link } from 'react-router-dom'

const services = [
  {
    name: 'Property Consultation',
    type: 'Professional Advice',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop',
    description: 'Expert guidance on property selection, investment opportunities, and market analysis',
    features: ['Market Analysis', 'Investment Advice', 'Property Evaluation'],
    area: 'Residential & Commercial',
    details: ['Free Consultation', 'Market Reports', 'Investment Strategies']
  },
  {
    name: 'Legal Documentation',
    type: 'Administrative Services',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop',
    description: 'Assistance with property contracts, title transfers, and legal paperwork',
    features: ['Contract Review', 'Title Transfers', 'Legal Compliance'],
    area: 'All Property Types',
    details: ['Document Preparation', 'Notary Services', 'Legal Guidance']
  },
  {
    name: 'Property Valuation',
    type: 'Assessment Services',
    icon: DollarSign,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop',
    description: 'Professional property appraisal and market value assessment services',
    features: ['Market Valuation', 'Comparative Analysis', 'Investment Assessment'],
    area: 'Valuation Reports',
    details: ['Detailed Reports', 'Market Comparison', 'Value Estimation']
  },
  {
    name: 'Rental Management',
    type: 'Property Services',
    icon: Key,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop',
    description: 'Comprehensive management services for rental properties and tenants',
    features: ['Tenant Screening', 'Rent Collection', 'Maintenance Coordination'],
    area: 'Rental Properties',
    details: ['Property Inspections', 'Contract Management', 'Issue Resolution']
  },
]

const stats = [
  { icon: Award, value: 'Since 2017', label: 'Years of Service', color: 'text-blue-500' },
  { icon: Building, value: '100+', label: 'Properties Consulted', color: 'text-emerald-500' },
  { icon: Users, value: '300+', label: 'Satisfied Clients', color: 'text-cyan-500' },
  { icon: MapPin, value: 'Lusaka', label: 'Service Area', color: 'text-amber-500' },
]

export function RealEstatePage() {
  return (
    <PageTransition>
      <div className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
              alt="Line-Age Real Estate Services"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/90" />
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
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-3.5">
                  <Home className="w-full h-full text-white" />
                </div>
                <span className="text-lg font-display font-medium text-cyan-400 tracking-wider">LINE-AGE REAL ESTATE SERVICES</span>
              </div>
              
              <h1 className="heading-display mb-8">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Professional Property Solutions
                </span>
              </h1>
              
              <p className="body-hero mb-12 max-w-2xl text-gray-300">
                Expert real estate consultation, legal documentation, property valuation, 
                and management services. Professional guidance for all your property needs.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    <Phone className="mr-3 w-5 h-5" />
                    Schedule Consultation
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <Link to="/contact" className="btn-secondary group">
                  <span className="flex items-center">
                    <MessageSquare className="mr-3 w-5 h-5" />
                    Request Service Information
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
                  <div className="glass-panel p-8 text-center hover:border-blue-500/30 transition-all duration-500 h-full">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${stat.color}/10 backdrop-blur-sm border border-current/20 p-4`}>
                      <stat.icon className={`w-full h-full ${stat.color}`} />
                    </div>
                    <div className={`text-4xl font-serif font-light mb-2 ${stat.color}`}>
                      {stat.value}
                    </div>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-spacing bg-gradient-to-b from-transparent to-gray-800/20">
          <div className="container-premium">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="divider-accent mb-8" />
              <h2 className="heading-section mb-6 text-white">
                Our <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Professional Services</span>
              </h2>
              <p className="body-large max-w-2xl mx-auto text-gray-400">
                Comprehensive real estate services for consultation, documentation, and management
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
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 backdrop-blur-sm border border-white/10 p-2.5">
                          <service.icon className="w-full h-full text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 text-left">
                        <span className="badge-elegant text-xs bg-gray-800/80 text-gray-300">{service.type}</span>
                        <h3 className="heading-card text-white mt-2 mb-1">{service.name}</h3>
                        <p className="text-sm text-cyan-400 font-medium">{service.area}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <p className="body-regular mb-6 text-gray-300">{service.description}</p>
                      
                      {/* Details */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2">
                          {service.details.map((detail, i) => (
                            <span key={i} className="badge-elegant text-xs bg-gray-800 text-gray-300">
                              {detail}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Features */}
                      <div className="mb-8">
                        <div className="space-y-2">
                          {service.features.map((feature, i) => (
                            <div key={i} className="flex items-center text-sm text-gray-400">
                              <Shield className="w-4 h-4 text-cyan-500 mr-2" />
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

        {/* Additional Services */}
        <section className="section-spacing">
          <div className="container-premium">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="heading-section mb-6 text-white">
                Additional <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Support Services</span>
              </h2>
              <p className="body-large max-w-2xl mx-auto text-gray-400">
                Complete support for all your real estate needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Property Research',
                  desc: 'Market research and property feasibility studies',
                  icon: Search,
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  title: 'Contract Services',
                  desc: 'Drafting and review of property agreements and contracts',
                  icon: Briefcase,
                  color: 'from-orange-500 to-amber-500'
                },
                {
                  title: 'Area Analysis',
                  desc: 'Neighborhood and development area assessment',
                  icon: MapPin,
                  color: 'from-emerald-500 to-green-500'
                }
              ].map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="glass-panel h-full p-8 hover:border-blue-500/30 transition-all duration-500">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-display font-semibold mb-3 text-white">{service.title}</h3>
                    <p className="text-gray-400">{service.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-spacing relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
              alt="Real Estate Consultation"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/80 to-gray-900/90" />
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
                <Building2 className="w-4 h-4" />
                <span className="text-xs tracking-widest">PROFESSIONAL CONSULTATION</span>
              </div>

              <h2 className="heading-section mb-8 text-white">
                Need Professional <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Real Estate Guidance?
                </span>
              </h2>
              
              <p className="body-large mb-12 text-gray-300">
                Contact our real estate experts for professional consultation, 
                legal documentation assistance, property valuation, and management services.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    <Phone className="mr-3 w-5 h-5" />
                    Schedule Free Consultation
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <Link to="/contact" className="btn-secondary group">
                  <span className="flex items-center">
                    <MessageSquare className="mr-3 w-5 h-5" />
                    Request Service Details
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