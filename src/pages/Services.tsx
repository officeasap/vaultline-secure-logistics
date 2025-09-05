import React from 'react';
import { Shield, Truck, Globe, Lock, Zap, Eye, Award, Clock, Bitcoin, Satellite } from 'lucide-react';
import secureTransportImage from '@/assets/secure-transport.jpg';

const Services = () => {
  const capabilities = [
    {
      icon: <Shield className="h-12 w-12" />,
      title: 'High-Value Transport',
      description: 'Specialized transport for assets worth $1M+',
      features: ['Armored vehicles', 'Armed security escorts', 'Multi-route contingency', 'Real-time monitoring']
    },
    {
      icon: <Bitcoin className="h-12 w-12" />,
      title: 'Cryptocurrency Logistics',
      description: 'Secure transport for digital asset hardware',
      features: ['Cold wallet transport', 'Faraday cage protection', 'EMP shielding', 'Air-gapped facilities']
    },
    {
      icon: <Eye className="h-12 w-12" />,
      title: 'Discreet Delivery',
      description: 'Confidential operations with zero visibility',
      features: ['Unmarked vehicles', 'Encrypted communications', 'Non-disclosure protocols', 'Anonymous packaging']
    },
    {
      icon: <Satellite className="h-12 w-12" />,
      title: 'Global Coverage',
      description: 'Worldwide secure logistics network',
      features: ['195+ countries', 'Local partnerships', 'Customs clearance', 'Embassy coordination']
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Emergency Response',
      description: '24/7 rapid response capabilities',
      features: ['Crisis management', 'Evacuation services', 'Emergency rerouting', 'Threat assessment']
    },
    {
      icon: <Lock className="h-12 w-12" />,
      title: 'Encrypted Notifications',
      description: 'Military-grade communication security',
      features: ['End-to-end encryption', 'Secure messaging', 'Biometric verification', 'Zero-knowledge protocols']
    }
  ];

  const certifications = [
    { name: 'ISO 27001', description: 'Information Security Management' },
    { name: 'SOC 2 Type II', description: 'Security & Availability Controls' },
    { name: 'ITAR Compliance', description: 'International Traffic in Arms' },
    { name: 'FIPS 140-2', description: 'Cryptographic Module Validation' },
    { name: 'TSA Certified', description: 'Transportation Security Administration' },
    { name: 'C-TPAT', description: 'Customs-Trade Partnership Against Terrorism' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative py-32 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(11, 29, 58, 0.85), rgba(47, 111, 78, 0.75)), url(${secureTransportImage})` 
        }}
      >
        <div className="vaultline-section text-center text-white">
          <h1 className="vaultline-heading text-5xl md:text-6xl mb-6">
            Premium Security Services
          </h1>
          <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            VaultLine delivers military-grade security solutions for the world's most valuable assets. 
            From cryptocurrency hardware to government documents, we ensure your shipments arrive safely.
          </p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="vaultline-section">
        <div className="text-center mb-16">
          <h2 className="vaultline-heading text-4xl mb-6">Our Capabilities</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive security services designed for high-stakes logistics operations.
          </p>
        </div>

        <div className="vaultline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <div key={index} className="vaultline-card">
              <div className="text-vaultline-deep-navy mb-6">
                {capability.icon}
              </div>
              
              <h3 className="vaultline-heading text-xl mb-3">
                {capability.title}
              </h3>
              
              <p className="text-muted-foreground mb-4">
                {capability.description}
              </p>
              
              <ul className="space-y-2">
                {capability.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-vaultline-emerald rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="vaultline-section bg-vaultline-deep-navy text-white">
        <div className="text-center mb-16">
          <h2 className="vaultline-heading text-4xl mb-6 text-vaultline-emerald">
            Trusted Worldwide
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Numbers that demonstrate our commitment to secure logistics excellence.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black text-vaultline-amber mb-2">99.99%</div>
            <div className="text-gray-300 uppercase tracking-wide text-sm">Security Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black text-vaultline-amber mb-2">$2.3B</div>
            <div className="text-gray-300 uppercase tracking-wide text-sm">Assets Protected</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black text-vaultline-amber mb-2">195</div>
            <div className="text-gray-300 uppercase tracking-wide text-sm">Countries Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black text-vaultline-amber mb-2">24/7</div>
            <div className="text-gray-300 uppercase tracking-wide text-sm">Operations</div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="vaultline-section">
        <div className="text-center mb-16">
          <h2 className="vaultline-heading text-4xl mb-6">Security Certifications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our security protocols meet or exceed the highest industry standards.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="vaultline-card text-center">
              <Award className="h-12 w-12 text-vaultline-emerald mx-auto mb-4" />
              <h3 className="vaultline-heading text-lg mb-2">{cert.name}</h3>
              <p className="text-sm text-muted-foreground">{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About VaultLine */}
      <section className="vaultline-section bg-muted/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="vaultline-heading text-4xl mb-6">About VaultLine</h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                Founded by former military security specialists and logistics experts, 
                VaultLine represents the evolution of secure transport services for the digital age.
              </p>
              <p>
                Our team combines decades of experience in government security operations 
                with cutting-edge technology to provide unparalleled protection for high-value assets.
              </p>
              <p>
                From cryptocurrency exchanges to Fortune 500 companies, our clients trust us 
                with their most critical shipments because we understand that security isn't 
                just about protection—it's about peace of mind.
              </p>
            </div>
          </div>

          <div className="vaultline-card bg-vaultline-emerald text-white">
            <h3 className="vaultline-heading text-2xl mb-6">Our Mission</h3>
            <blockquote className="text-lg italic leading-relaxed">
              "To provide the world's most secure logistics network, ensuring that high-value 
              assets reach their destination with absolute certainty and complete discretion."
            </blockquote>
            <div className="mt-6 pt-6 border-t border-emerald-400">
              <div className="font-bold">Marcus Chen, CEO</div>
              <div className="text-emerald-200 text-sm">Former Special Operations Commander</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="vaultline-section bg-vaultline-platinum">
        <div className="text-center">
          <h2 className="vaultline-heading text-4xl mb-6">Ready to Secure Your Assets?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Contact our security specialists for a confidential consultation and custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="vaultline-button-primary inline-flex items-center justify-center px-10 py-6 text-lg no-underline"
            >
              <Clock className="mr-2 h-6 w-6" />
              Schedule Consultation
            </a>
            <a 
              href="tel:+15558285899" 
              className="vaultline-button-accent inline-flex items-center justify-center px-10 py-6 text-lg no-underline"
            >
              <Shield className="mr-2 h-6 w-6" />
              Emergency: (555) VAULT-99
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;