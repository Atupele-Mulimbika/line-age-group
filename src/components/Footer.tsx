import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-black/50 mt-24"> {/* Added mt-24 for top margin */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Business Units</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/electronics" className="text-gray-400 hover:text-electric-blue transition-colors">
                  Line-Age Electronics
                </Link>
              </li>
              <li>
                <Link to="/motors" className="text-gray-400 hover:text-racing-red transition-colors">
                  Line-Age Motors
                </Link>
              </li>
              <li>
                <Link to="/farms" className="text-gray-400 hover:text-forest-green transition-colors">
                   Line-Age  Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-400">
                <MapPin className="w-5 h-5 mr-3 text-lineage-gold" />
                Lusaka town, Lusaka, Zambia
              </li>
              <li className="flex items-center text-gray-400">
                <Phone className="w-5 h-5 mr-3 text-lineage-gold" />
                +260 972 004703
              </li>
              <li className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 mr-3 text-lineage-gold" />
                arnoldkalepa14@gmail.com
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>

            
            {/* Social links */}
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-lineage-gold/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500">
          <p>© {currentYear} Line-Age Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}