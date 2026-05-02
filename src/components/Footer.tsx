import React from 'react';
import { Mountain, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="h-8 w-8 text-forest-green" />
              <span className="text-xl font-bold">Encounter Destination</span>
            </div>
            <p className="text-gray-300 mb-4">
              Discover the beauty of Nepal's mountains with authentic trekking experiences led by local experts.
              Child Company of ACME adv.ltd
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-sky-blue cursor-pointer transition-colors" />
              <a
                href="https://www.instagram.com/encounterdestination/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-blue transition-colors"
              >
                <Instagram className="h-5 w-5 text-gray-400 hover:text-sky-blue cursor-pointer transition-colors" />
              </a>
              <Twitter className="h-5 w-5 text-gray-400 hover:text-sky-blue cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/treks" className="text-gray-300 hover:text-sky-blue transition-colors">Popular Treks</a></li>
              <li><a href="/blog" className="text-gray-300 hover:text-sky-blue transition-colors">Blog</a></li>
              <li><a href="/reviews" className="text-gray-300 hover:text-sky-blue transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Popular Treks */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Treks</h3>
            <ul className="space-y-2">
              <li><a href="/trek/1" className="text-gray-300 hover:text-sky-blue transition-colors">Everest Base Camp</a></li>
              <li><a href="/trek/2" className="text-gray-300 hover:text-sky-blue transition-colors">Annapurna Circuit</a></li>
              <li><a href="/trek/3" className="text-gray-300 hover:text-sky-blue transition-colors">Langtang Valley</a></li>
              <li><a href="/trek/4" className="text-gray-300 hover:text-sky-blue transition-colors">Mardi Himal</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-sky-blue" />
                <span className="text-gray-300">LakesideRd,Pokhara,Nepal</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-sky-blue" />
                <span className="text-gray-300">+977 9866042466</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-sky-blue" />
                <span className="text-gray-300">encounternepaltrek@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 Encounter Destination. All rights reserved. Made By Swachhal.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;