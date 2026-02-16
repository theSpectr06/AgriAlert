import { Sprout, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', section: 'hero' },
    { label: 'Live Map', section: 'map' },
    { label: 'Report Outbreak', section: 'report' },
    { label: 'Disease Info', section: 'diseases' },
    { label: 'Statistics', section: 'statistics' },
  ];

  const aboutLinks = [
    { label: 'Our Mission', href: '#' },
    { label: 'How It Works', href: '#' },
    { label: 'Partners', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ];

  return (
    <footer className="bg-[#1F2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Sprout className="h-8 w-8 text-teal-400" />
              <span className="text-2xl font-bold">AgriAlert</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Early Warning System for Kerala Farmers. Protecting livelihoods through 
              technology and community-driven disease reporting.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-teal-400">Built with</span>
              <span>❤️</span>
              <span className="text-gray-400">for Kerala Farmers</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.section}>
                  <button
                    onClick={() => scrollToSection(link.section)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Helpline</p>
                  <p className="text-white font-medium">1800-425-1801</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white font-medium">support@agrialert.in</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Address</p>
                  <p className="text-white font-medium text-sm">
                    Department of Animal Husbandry<br />
                    Thrissur, Kerala - 680001
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} AgriAlert. All rights reserved. A initiative for Kerala Farmers.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Powered by</span>
              <span className="text-teal-400 font-medium">Greenpulse</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
