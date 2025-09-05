import React from 'react';
import QRGrid from '@/components/QRGrid';
import { Shield, AlertTriangle, Clock, CheckCircle } from 'lucide-react';

const Pay = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="vaultline-hero py-32">
        <div className="vaultline-section text-center text-white">
          <h1 className="vaultline-heading text-5xl md:text-6xl mb-6">
            Cryptocurrency Payment Portal
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Secure, anonymous payments using Bitcoin, Ethereum, and USDT. 
            All transactions are monitored with blockchain verification.
          </p>
        </div>
      </section>

      {/* Payment Grid */}
      <section className="vaultline-section">
        <QRGrid />
      </section>

      {/* Security & Process Info */}
      <section className="vaultline-section bg-muted/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Security Information */}
          <div className="vaultline-card">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="h-8 w-8 text-vaultline-emerald" />
              <h2 className="vaultline-heading text-2xl">Payment Security</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-vaultline-emerald mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Multi-Signature Wallets</h4>
                  <p className="text-sm text-muted-foreground">All payments require multiple confirmations for maximum security</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-vaultline-emerald mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Blockchain Verification</h4>
                  <p className="text-sm text-muted-foreground">Every transaction is verified on-chain with immutable records</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-vaultline-emerald mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Zero-Knowledge Privacy</h4>
                  <p className="text-sm text-muted-foreground">Your payment details remain completely private and anonymous</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-vaultline-emerald mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Cold Storage Protection</h4>
                  <p className="text-sm text-muted-foreground">Funds are immediately transferred to air-gapped cold storage</p>
                </div>
              </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="vaultline-card">
            <div className="flex items-center space-x-3 mb-6">
              <Clock className="h-8 w-8 text-vaultline-amber" />
              <h2 className="vaultline-heading text-2xl">Payment Process</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-vaultline-deep-navy text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <div>
                  <h4 className="font-semibold mb-1">Send Payment</h4>
                  <p className="text-sm text-muted-foreground">Transfer exact amount to provided wallet address</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-vaultline-deep-navy text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <div>
                  <h4 className="font-semibold mb-1">Network Confirmation</h4>
                  <p className="text-sm text-muted-foreground">Wait for blockchain confirmations (10-60 minutes)</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-vaultline-deep-navy text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                <div>
                  <h4 className="font-semibold mb-1">Payment Verified</h4>
                  <p className="text-sm text-muted-foreground">Our system automatically verifies the transaction</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-vaultline-emerald text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                <div>
                  <h4 className="font-semibold mb-1">Service Activated</h4>
                  <p className="text-sm text-muted-foreground">Your secure logistics service begins immediately</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notices */}
      <section className="vaultline-section">
        <div className="vaultline-card bg-vaultline-signal-red/5 border border-vaultline-signal-red/20">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-vaultline-signal-red mt-1 flex-shrink-0" />
            <div>
              <h3 className="vaultline-heading text-lg text-vaultline-signal-red mb-3">Important Payment Notices</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• <strong>Double-check wallet addresses</strong> - cryptocurrency transactions cannot be reversed</p>
                <p>• <strong>Send exact amount only</strong> - overpayments may result in service delays</p>
                <p>• <strong>Network fees apply</strong> - ensure you account for blockchain transaction fees</p>
                <p>• <strong>Payment timeout</strong> - quotes are valid for 24 hours from generation</p>
                <p>• <strong>Test transactions</strong> - small test payments are recommended for new clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="vaultline-section bg-vaultline-platinum">
        <div className="text-center">
          <h2 className="vaultline-heading text-3xl mb-6">Need Payment Support?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Our 24/7 secure operations team is available to assist with payment verification 
            and technical support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:payments@vaultline.com" 
              className="vaultline-button-primary inline-flex items-center justify-center px-8 py-4 text-lg no-underline"
            >
              Email Support
            </a>
            <a 
              href="tel:+15558285899" 
              className="vaultline-button-accent inline-flex items-center justify-center px-8 py-4 text-lg no-underline"
            >
              Call: +1 (555) VAULT-99
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pay;