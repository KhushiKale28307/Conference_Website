import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    conference: [
      { name: 'About', href: '/' },
      { name: 'Speakers', href: '/speakers' },
      { name: 'Schedule', href: '/schedule' },
      { name: 'Submit Paper', href: '/submit-paper' },
    ],
    information: [
      { name: 'Registration', href: '/tickets' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Venue', href: '/' },
      { name: 'FAQ', href: '/' },
    ],
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-teal-950 to-gray-900 text-gray-300 border-t-2 border-teal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/vit-logo.png.png" 
                alt="VIT Logo" 
                className="h-14 w-14 object-contain bg-white p-1 rounded-lg"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.style.display = 'none';
                }}
              />
              <div>
                <h3 className="text-white font-bold text-lg">International Conference 2025</h3>
                <p className="text-sm text-teal-300">VIT Pune</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Collaborate, Innovate, Advance: Chemistry for Health
            </p>
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-teal-400" />
                <span className="text-sm">Vishwakarma Institute of Technology, Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-teal-400" />
                <a href="mailto:conference@vit.edu" className="text-sm hover:text-teal-400 transition-colors">
                  conference@vit.edu
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-teal-400" />
                <span className="text-sm">+91 XXX XXX XXXX</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Conference</h4>
            <ul className="space-y-2">
              {footerLinks.conference.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Information</h4>
            <ul className="space-y-2">
              {footerLinks.information.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2025 Vishwakarma Institute of Technology. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;