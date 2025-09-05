import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service_type: '',
    urgency: '',
    message: '',
    estimated_value: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission - in real app this would save to Supabase
    setTimeout(() => {
      toast({
        title: "Secure Message Sent",
        description: "Your encrypted inquiry has been received. We'll respond within 2 hours.",
      });
      setLoading(false);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        service_type: '',
        urgency: '',
        message: '',
        estimated_value: ''
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Clock className="h-6 w-6" />,
      title: '24/7 Secure Operations',
      details: ['Round-the-clock monitoring', 'Emergency response available', 'Global time zone coverage']
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Secure Communication',
      details: ['+1 (555) VAULT-99', 'Encrypted voice lines', 'Signal: +1-555-SECURE']
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Encrypted Email',
      details: ['secure@vaultline.com', 'PGP encryption available', 'Response within 2 hours']
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Global Headquarters',
      details: ['Secure Operations Center', 'Classified Location', 'By appointment only']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="vaultline-hero py-32">
        <div className="vaultline-section text-center text-white">
          <h1 className="vaultline-heading text-5xl md:text-6xl mb-6">
            Secure Contact Portal
          </h1>
          <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            Get in touch with our security specialists for confidential consultations, 
            emergency support, or custom logistics solutions.
          </p>
        </div>
      </section>

      <div className="vaultline-section">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="vaultline-card">
              <div className="flex items-center space-x-3 mb-8">
                <Shield className="h-8 w-8 text-vaultline-emerald" />
                <h2 className="vaultline-heading text-2xl">Secure Inquiry Form</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="vaultline-input"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="vaultline-input"
                      placeholder="Company/Organization"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address *</label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="vaultline-input"
                      placeholder="secure@yourcompany.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="vaultline-input"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Service Type *</label>
                    <Select required onValueChange={(value) => handleInputChange('service_type', value)}>
                      <SelectTrigger className="vaultline-input">
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-value-transport">High-Value Transport</SelectItem>
                        <SelectItem value="cryptocurrency-logistics">Cryptocurrency Logistics</SelectItem>
                        <SelectItem value="discreet-delivery">Discreet Delivery</SelectItem>
                        <SelectItem value="emergency-response">Emergency Response</SelectItem>
                        <SelectItem value="consultation">Security Consultation</SelectItem>
                        <SelectItem value="other">Other Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2">Urgency Level</label>
                    <Select onValueChange={(value) => handleInputChange('urgency', value)}>
                      <SelectTrigger className="vaultline-input">
                        <SelectValue placeholder="Select urgency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emergency">Emergency (Immediate)</SelectItem>
                        <SelectItem value="urgent">Urgent (24-48 hours)</SelectItem>
                        <SelectItem value="normal">Normal (3-7 days)</SelectItem>
                        <SelectItem value="planning">Planning (2+ weeks)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Estimated Asset Value</label>
                  <Select onValueChange={(value) => handleInputChange('estimated_value', value)}>
                    <SelectTrigger className="vaultline-input">
                      <SelectValue placeholder="Select value range (confidential)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-100k">Under $100,000</SelectItem>
                      <SelectItem value="100k-500k">$100,000 - $500,000</SelectItem>
                      <SelectItem value="500k-1m">$500,000 - $1,000,000</SelectItem>
                      <SelectItem value="1m-10m">$1,000,000 - $10,000,000</SelectItem>
                      <SelectItem value="over-10m">Over $10,000,000</SelectItem>
                      <SelectItem value="classified">Classified/Undisclosed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Secure Message *</label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="vaultline-input min-h-[120px]"
                    placeholder="Please describe your security requirements, timeline, and any special considerations..."
                  />
                </div>

                <Button
                  type="submit"
                  className="vaultline-button-primary w-full text-lg py-6"
                  disabled={loading}
                >
                  {loading ? (
                    'Encrypting & Sending...'
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Secure Inquiry
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 p-4 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground text-center">
                  <Shield className="inline h-4 w-4 mr-1" />
                  All communications are encrypted with military-grade security
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="vaultline-card">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-vaultline-emerald">
                    {info.icon}
                  </div>
                  <h3 className="vaultline-heading text-lg">{info.title}</h3>
                </div>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-sm text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Telegram Contact */}
            <div className="vaultline-card bg-vaultline-emerald text-white">
              <div className="flex items-center space-x-3 mb-4">
                <MessageCircle className="h-6 w-6" />
                <h3 className="vaultline-heading text-lg">Telegram Secure Chat</h3>
              </div>
              <p className="text-sm text-emerald-100 mb-4">
                For immediate secure communication via encrypted messaging.
              </p>
              <Button 
                variant="outline" 
                className="w-full border-white text-white hover:bg-white hover:text-vaultline-emerald"
                onClick={() => window.open('https://t.me/vaultlinesecure', '_blank')}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Open Telegram Chat
              </Button>
            </div>

            {/* Emergency Notice */}
            <div className="vaultline-card bg-vaultline-signal-red text-white">
              <h3 className="vaultline-heading text-lg mb-3">Security Emergency</h3>
              <p className="text-sm mb-4">
                If your shipment is compromised or you suspect a security breach:
              </p>
              <Button 
                variant="outline" 
                className="w-full border-white text-white hover:bg-white hover:text-vaultline-signal-red"
                onClick={() => window.open('tel:+15558285899', '_self')}
              >
                <Phone className="mr-2 h-4 w-4" />
                Emergency Hotline
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;