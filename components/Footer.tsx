
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, MessageCircle } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="bg-white p-2 rounded-lg inline-block">
              <Logo className="h-20 w-auto" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              DJ Academe is a premier international academic platform dedicated to fostering scholarly dialogue, research excellence, and Intellectual Property Rights awareness across the globe.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-logo-red transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-logo-red transition-colors"><Twitter size={18} /></a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="p-2 bg-zinc-800 rounded-full hover:bg-green-600 transition-colors"><MessageCircle size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-zinc-800 pb-2">Quick Links</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#/journal" className="hover:text-white transition-colors">Our Journal</a></li>
              <li><a href="#/books" className="hover:text-white transition-colors">Book Catalog</a></li>
              <li><a href="#/articles" className="hover:text-white transition-colors">Latest Articles</a></li>
              <li><a href="#/submit" className="hover:text-white transition-colors">Submission Portal</a></li>
              <li><a href="#/information" className="hover:text-white transition-colors">Author Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-zinc-800 pb-2">Information</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Editorial Board</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">IPR Services</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-zinc-800 pb-2">Contact Us</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-logo-red flex-shrink-0" />
                <span>123 Global Research Tower, Suite 400, Academic City, International Zone</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-logo-red flex-shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-logo-red flex-shrink-0" />
                <span>editor@djacademe.org</span>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle size={20} className="text-green-500 flex-shrink-0" />
                <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="underline">Chat on WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-zinc-800 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} DJ Academe. All Rights Reserved. Empowering Research and Knowledge.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
