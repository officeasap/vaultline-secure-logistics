import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-vaultline-deep-navy text-primary-foreground">
      <div className="vaultline-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-vaultline-emerald" />
              <div>
                <div className="text-xl font-bold">VAULTLINE</div>
                <div className="text-xs text-gray-300 uppercase tracking-wider">Secure Logistics</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium secure logistics solutions for high-value shipments worldwide. 
              Military-grade security, encrypted tracking, and cryptocurrency payments.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="vaultline-heading text-lg text-vaultline-emerald">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/track" className="text-gray-300 hover:text-white transition-colors text-sm">Track Shipment</Link>
              <Link to="/pay" className="text-gray-300 hover:text-white transition-colors text-sm">Crypto Pay</Link>
              <Link to="/services" className="text-gray-300 hover:text-white transition-colors text-sm">Services</Link>
              <Link to="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact</Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="vaultline-heading text-lg text-vaultline-emerald">Services</h3>
            <div className="flex flex-col space-y-2 text-sm text-gray-300">
              <div>High-Value Transport</div>
              <div>Cryptocurrency Logistics</div>
              <div>Encrypted Notifications</div>
              <div>Discreet Delivery</div>
              <div>Global Coverage</div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="vaultline-heading text-lg text-vaultline-emerald">Contact</h3>
            <div className="flex flex-col space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-gray-300">
                <Clock className="h-4 w-4" />
                <span>24/7 Secure Operations</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>+1 (555) VAULT-99</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>secure@vaultline.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>Global Secure Network</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 VaultLine Secure Logistics. All rights reserved. Military-grade security.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/security" className="hover:text-white transition-colors">Security Protocol</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;