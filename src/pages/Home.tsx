import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, Truck, Globe, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import SecurityPromise from '@/components/SecurityPromise';
import heroVaultImage from '@/assets/hero-vault.jpg';

const Home = () => {
  const trustBadges = [
    { icon: Shield, text: 'ISO 27001 Certified' },
    { icon: Lock, text: 'Military-Grade Security' },
    { icon: Globe, text: 'Global Coverage' },
    { icon: Truck, text: '24/7 Monitoring' },
  ];

  const features = [
    'End-to-end encryption for all shipments',
    'Real-time satellite tracking',
    'Cryptocurrency payment support',
    'Discreet unmarked delivery',
    'Up to $10M insurance coverage',
    'Emergency response protocols',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
        style={{ 
          backgroundImage: `linear-gradient(rgba(11, 29, 58, 0.85), rgba(47, 111, 78, 0.75)), url(${heroVaultImage})` 
        }}
      >
        <div className="vaultline-section text-center text-white">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 leading-tight">
              <span className="text-gradient-accent">Secure</span> Logistics
              <br />
              <span className="text-white">Redefined</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Military-grade security for your most valuable shipments. 
              Encrypted tracking, cryptocurrency payments, and global coverage.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link to="/track">
                <Button className="vaultline-button-primary text-lg px-12 py-6">
                  <Shield className="mr-2 h-6 w-6" />
                  Track Shipment
                </Button>
              </Link>
              <Link to="/pay">
                <Button className="vaultline-button-accent text-lg px-12 py-6">
                  <ArrowRight className="mr-2 h-6 w-6" />
                  Crypto Pay
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <badge.icon className="h-8 w-8 text-vaultline-emerald mb-2" />
                  <span className="text-sm font-semibold text-center">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="vaultline-section bg-background">
        <div className="text-center mb-16">
          <h2 className="vaultline-heading text-4xl mb-6">Why Choose VaultLine</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The world's most secure logistics network, trusted by governments, 
            corporations, and high-net-worth individuals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-4">
                <CheckCircle className="h-6 w-6 text-vaultline-emerald flex-shrink-0" />
                <span className="text-lg">{feature}</span>
              </div>
            ))}
          </div>

          <div className="vaultline-card bg-vaultline-deep-navy text-white">
            <h3 className="vaultline-heading text-2xl mb-6 text-vaultline-emerald">
              Enterprise Security Standards
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Encryption Level</span>
                <span className="font-bold">AES-256</span>
              </div>
              <div className="flex justify-between">
                <span>Security Uptime</span>
                <span className="font-bold">99.99%</span>
              </div>
              <div className="flex justify-between">
                <span>Response Time</span>
                <span className="font-bold">&lt; 15 seconds</span>
              </div>
              <div className="flex justify-between">
                <span>Global Coverage</span>
                <span className="font-bold">195 Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Promise */}
      <SecurityPromise />

      {/* CTA Section */}
      <section className="vaultline-section bg-vaultline-platinum">
        <div className="text-center">
          <h2 className="vaultline-heading text-4xl mb-6">Ready to Secure Your Shipment?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied clients who trust VaultLine with their most valuable assets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="vaultline-button-primary text-lg px-10 py-6">
                Get Quote
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="text-lg px-10 py-6">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;