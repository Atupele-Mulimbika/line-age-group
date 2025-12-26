import React from 'react'
import { motion } from 'framer-motion'
import { 
  Cpu, 
  Zap, 
  Shield, 
  Globe, 
  Clock,
  Award,
  Smartphone,
  Laptop,
  Headphones,
  Tablet,
  Wifi,
  Battery,
  Settings,
  Cloud,
  ArrowRight,
  Gamepad2,
  Wrench,
  Repeat,
  BatteryCharging,
  SmartphoneCharging,
  Monitor,
  Keyboard,
  Mouse,
  Cable,
  DollarSign,
  Gift
} from 'lucide-react'
import { FloatingCard } from '../components/FloatingCard'
import { PageTransition } from '../components/PageTransition'
import { Link } from 'react-router-dom'

const services = [
  {
    name: 'Trade-In Program',
    category: 'Value Exchange',
    icon: Repeat,
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=2125&auto=format&fit=crop',
    description: 'Get credit for your old devices. Trade smartphones, tablets, laptops, and gaming consoles.',
    features: ['Instant Valuation', 'Immediate Credit', 'Eco-Friendly'],
    specs: ['Free Data Wipe', 'No Hidden Fees', 'Multiple Device Types']
  },
  {
    name: 'Gaming & Consoles',
    category: 'Entertainment',
    icon: Gamepad2,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=2070&auto=format&fit=crop',
    description: 'Latest consoles, games, controllers, headsets, and full gaming setups.',
    features: ['New & Pre-owned', 'Full Accessory Range', 'Trade-in Available'],
    specs: ['PS5, Xbox, Nintendo', 'VR Ready', 'High-Performance']
  },
  {
    name: 'Repair Services',
    category: 'Support',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop',
    description: 'Professional repair for phones, tablets, laptops, consoles, and other electronics.',
    features: ['Same-Day Service', 'Genuine Parts', 'Warranty Included'],
    specs: ['Screen Replacement', 'Battery Service', 'Water Damage']
  },
  {
    name: 'Laptops & Computers',
    category: 'Computing',
    icon: Laptop,
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop',
    description: 'From business laptops to gaming rigs. Custom builds available.',
    features: ['Custom Builds', 'Business Grade', 'Gaming Systems'],
    specs: ['Latest Processors', 'SSD Storage', 'High-End Graphics']
  },
  {
    name: 'Kids Tablets & Devices',
    category: 'Family Tech',
    icon: Tablet,
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2084&auto=format&fit=crop',
    description: 'Child-friendly tablets with educational apps and parental controls.',
    features: ['Parental Controls', 'Educational Content', 'Durable Design'],
    specs: ['Kid-Proof Cases', 'Eye Protection', 'Age-Appropriate']
  },
  {
    name: 'Power Banks & Charging',
    category: 'Accessories',
    icon: BatteryCharging,
    image: 'https://img.freepik.com/free-photo/black-power-bank-digital-device_53876-96820.jpg?t=st=1766703449~exp=1766707049~hmac=aa1aebe30003bf01c1a75cf154c5fe072fac9d6159b819e5cb65bff0d19e761c',
    description: 'Portable power solutions for all devices. Fast charging technology.',
    features: ['High Capacity', 'Fast Charging', 'Multi-Device'],
    specs: ['20,000mAh+', 'USB-C PD', 'Wireless Options']
  },
  {
    name: 'Smartphones & Tablets',
    category: 'Mobile',
    icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop',
    description: 'Latest smartphones, tablets, and mobile accessories from top brands.',
    features: ['New & Refurbished', 'Unlocked Devices', 'Accessory Bundles'],
    specs: ['5G Ready', 'Premium Cameras', 'All Major Brands']
  },
  {
    name: 'Audio & Headphones',
    category: 'Sound',
    icon: Headphones,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
    description: 'Premium headphones, earbuds, speakers, and audio equipment.',
    features: ['Noise Cancelling', 'Wireless Freedom', 'Studio Quality'],
    specs: ['Hi-Res Audio', 'Long Battery', 'Multi-Device Pair']
  },
  {
    name: 'PC Components',
    category: 'DIY',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=2074&auto=format&fit=crop',
    description: 'Graphics cards, processors, RAM, storage, and everything for PC building.',
    features: ['Latest Gen Components', 'Performance Focused', 'Compatibility Guaranteed'],
    specs: ['RTX/AMD GPUs', 'DDR5 RAM', 'NVMe SSDs']
  },
  {
    name: 'Monitors & Displays',
    category: 'Visual',
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=2075&auto=format&fit=crop',
    description: 'Gaming monitors, professional displays, and home theater screens.',
    features: ['4K/8K Resolution', 'High Refresh Rate', 'Curved Options'],
    specs: ['OLED/IPS Panels', '144Hz+', 'HDR Support']
  },
  {
    name: 'Keyboards & Mice',
    category: 'Peripherals',
    icon: Keyboard,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?q=80&w=2036&auto=format&fit=crop',
    description: 'Mechanical keyboards, gaming mice, and productivity peripherals.',
    features: ['Mechanical Switches', 'RGB Lighting', 'Ergonomic Design'],
    specs: ['Wireless/Wired', 'Programmable', 'High DPI']
  },
  {
    name: 'Cables & Adapters',
    category: 'Essentials',
    icon: Cable,
    image: 'https://img.freepik.com/free-photo/charger-usb-cable-type-c-white-isolated-background_58702-4501.jpg?t=st=1766703313~exp=1766706913~hmac=8e465f69b9e70d8650c04d30d987cfe76813597ca04f85529720ef4a100420de',
    description: 'All necessary cables, adapters, docks, and connectivity solutions.',
    features: ['Premium Quality', 'Lifetime Warranty', 'Complete Selection'],
    specs: ['USB-C/Thunderbolt', 'HDMI/DisplayPort', 'Fast Data Transfer']
  },
  {
    name: 'Deals & Bundles',
    category: 'Savings',
    icon: Gift,
    image: 'https://images.unsplash.com/photo-1607082350899-7e105aa886ae?q=80&w=2078&auto=format&fit=crop',
    description: 'Special bundles, holiday deals, and package savings on electronics.',
    features: ['Limited Time Offers', 'Bundle Savings', 'Clearance Items'],
    specs: ['Save Up To 40%', 'Free Accessories', 'Exclusive Offers']
  },
  {
    name: 'Smart Home Devices',
    category: 'Automation',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop',
    description: 'Smart speakers, security cameras, lighting, and home automation.',
    features: ['Voice Control', 'Energy Saving', 'Security Focused'],
    specs: ['WiFi/Bluetooth', 'App Controlled', 'Multi-Room']
  }
]

const stats = [
  
  { icon: Shield, value: '99.9%', label: 'System Uptime', color: 'text-corporate-blue' },
  { icon: Clock, value: '24/7', label: 'Technical Support', color: 'text-accent-gold' },
]

export function ElectronicsPage() {
  return (
    <PageTransition>
      <div className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://www.istudiobyspvi.com/cdn/shop/files/AirPods_Pro_2nd_Gen_with_USB-C_PDP_Image_Position-1__global.jpg?v=1718102135&width=1445"
              alt="Line-Age Electronics"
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
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-corporate-sky to-corporate-blue p-3.5">
                  <Cpu className="w-full h-full text-white" />
                </div>
                <span className="text-lg font-display font-medium text-corporate-sky tracking-wider">LINE-AGE ELECTRONICS</span>
              </div>
              
              <h1 className="heading-display mb-8">
                <span className="gradient-text-blue">
                  Your Complete Electronics Destination
                </span>
              </h1>
              
              <p className="body-hero mb-12 max-w-2xl">
                From gaming to productivity, repair to trade-ins. We offer everything you need 
                in consumer electronics with expert service and competitive pricing.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    Visit Our Store
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary group"
                >
                  <span className="flex items-center">
                    Browse All Services
                    <Settings className="ml-3 w-5 h-5" />
                  </span>
                </motion.button>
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
                    <div className={`text-4xl font-serif font-light mb-2 ${stat.color}`}>
                      {stat.value}
                    </div>
                    <p className="text-sm text-slate-gray">{stat.label}</p>
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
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
                Our <span className="gradient-text-blue">Electronics Services</span>
              </h2>
              <p className="body-large max-w-2xl mx-auto">
                Everything you need in one place - products, services, and expert support
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <FloatingCard key={service.name} delay={index * 0.05}>
                  <div className="card-premium h-full hover:scale-[1.02] transition-transform duration-300">
                    {/* Image Container */}
                    <div className="card-image-container h-48">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="card-image"
                        loading="lazy"
                      />
                      <div className="card-overlay" />
                      <div className="absolute top-4 left-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-corporate-sky/20 to-corporate-blue/10 backdrop-blur-sm border border-white/10 p-2">
                          <service.icon className="w-full h-full text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-left">
                        <span className="badge-elegant text-xs">{service.category}</span>
                        <h3 className="heading-card text-white mt-2 mb-1">{service.name}</h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="body-regular mb-4 text-sm">{service.description}</p>
                      
                      {/* Specs */}
                      <div className="mb-4">
                        <div className="space-y-1.5">
                          {service.specs.map((spec, i) => (
                            <div key={i} className="flex items-center text-xs text-pearl-gray">
                              <div className="w-1.5 h-1.5 rounded-full bg-corporate-sky mr-2" />
                              {spec}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Features */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-1.5">
                          {service.features.map((feature, i) => (
                            <span key={i} className="badge-elegant text-xs px-2 py-1">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Link 
                          to="/contact" 
                          className="btn-secondary flex-1 group text-xs py-2"
                        >
                          <span className="flex items-center justify-center">
                            Learn More
                            <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                          </span>
                        </Link>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="btn-primary flex-1 text-xs py-2 group"
                        >
                          <span className="flex items-center justify-center">
                            <DollarSign className="w-3.5 h-3.5 mr-1.5" />
                            Shop Now
                          </span>
                        </motion.button>
                      </div>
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
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1974&auto=format&fit=crop"
              alt="Electronics Store"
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
                <Battery className="w-4 h-4" />
                <span className="text-xs tracking-widest">ONE-STOP ELECTRONICS SHOP</span>
              </div>

              <h2 className="heading-section mb-8 text-white">
                Visit Our <span className="gradient-text-blue">Electronics Store</span>
              </h2>
              
              <p className="body-large mb-12 text-pearl-gray/80">
                Get expert advice, hands-on demos, and the best deals on electronics. 
                Trade in your old devices, get repairs done professionally, or explore 
                the latest tech innovations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/contact" className="btn-primary group">
                  <span className="flex items-center">
                    <Shield className="mr-3 w-5 h-5" />
                    Find Store Location
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary group"
                >
                  <span className="flex items-center">
                    <Globe className="mr-3 w-5 h-5" />
                    Check Repair Status
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}