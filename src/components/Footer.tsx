import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-[#1a1a1a] text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-bold mb-4">RAISONI GROUP</div>
          <p className="text-gray-400 text-sm leading-relaxed">
            A leading educational network in India, dedicated to academic excellence and research-driven innovation.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold text-[#E54715] mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Leadership</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#E54715] mb-4">Campuses</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Nagpur</li>
            <li>Pune</li>
            <li>Amravati</li>
            <li>Jalgaon</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#E54715] mb-4">Contact HR</h4>
          <div className="space-y-3 text-gray-400 text-sm">
            <div className="flex items-center"><Mail size={16} className="mr-2"/> careers@raisoni.net</div>
            <div className="flex items-center"><Phone size={16} className="mr-2"/> +91 712 1234 567</div>
            <div className="flex gap-4 mt-4">
              <Facebook size={20} className="hover:text-[#E54715] cursor-pointer"/>
              <Twitter size={20} className="hover:text-[#E54715] cursor-pointer"/>
              <Linkedin size={20} className="hover:text-[#E54715] cursor-pointer"/>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; 2025 G.H. Raisoni Group. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;