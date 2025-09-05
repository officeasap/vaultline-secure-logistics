import React from 'react';
import { Shield, Lock, Eye, Zap, Globe, Award } from 'lucide-react';

const SecurityPromise = () => {
  const securityFeatures = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Military-Grade Security',
      description: 'AES-256 encryption, multi-factor authentication, and zero-knowledge protocols protect every shipment.',
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: 'Encrypted Tracking',
      description: 'End-to-end encrypted tracking data with blockchain verification ensures complete privacy.',
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: 'Discreet Operations',
      description: 'Unmarked vehicles, secure facilities, and confidential handling for maximum discretion.',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Real-Time Monitoring',
      description: '24/7 satellite tracking with instant alerts and emergency response protocols.',
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Network',
      description: 'Secure facilities and trusted partners worldwide with consistent security standards.',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Insurance Coverage',
      description: 'Comprehensive insurance up to $10M with zero-liability guarantee for our clients.',
    },
  ];

  return (
    <section className="vaultline-section bg-gradient-to-br from-vaultline-deep-navy via-vaultline-steel-gray to-vaultline-emerald text-white">
      <div className="text-center mb-16">
        <h2 className="vaultline-heading text-4xl md:text-5xl mb-6 text-gradient-accent">
          Our Security Promise
        </h2>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto">
          VaultLine operates with the highest security standards in the logistics industry. 
          Your valuable shipments receive the same protection as government assets.
        </p>
      </div>

      <div className="vaultline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {securityFeatures.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:scale-105 border border-white/20"
          >
            <div className="text-vaultline-emerald mb-4">
              {feature.icon}
            </div>
            <h3 className="vaultline-heading text-xl mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-200 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="vaultline-card bg-vaultline-emerald text-white max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="vaultline-heading text-2xl mb-2">Security Certification</h3>
              <p className="text-emerald-100">
                ISO 27001 certified • SOC 2 Type II compliant • Military contractor approved
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Award className="h-16 w-16 text-vaultline-amber" />
              <div className="text-left">
                <div className="font-bold text-lg">99.99%</div>
                <div className="text-emerald-100 text-sm">Security Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityPromise;