import React, { useState } from 'react';
import TrackingForm from '@/components/TrackingForm';
import { Timeline, type TimelineEvent } from '@/components/Timeline';
import { Shield, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import trackingCenterImage from '@/assets/tracking-center.jpg';

const Track = () => {
  const [trackingData, setTrackingData] = useState<TimelineEvent[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const { toast } = useToast();

  // Mock tracking data - in real app this would come from Supabase
  const mockTrackingData: TimelineEvent[] = [
    {
      id: '1',
      title: 'Secure Package Pickup',
      description: 'Your high-value item has been collected by our certified secure transport team.',
      timestamp: '2024-09-05 09:15:00',
      location: 'VaultLine Secure Facility - New York',
      status: 'completed',
      icon: 'shield'
    },
    {
      id: '2',
      title: 'Security Verification Complete',
      description: 'Multi-factor authentication and biometric verification completed successfully.',
      timestamp: '2024-09-05 10:30:00',
      location: 'Security Processing Center - NY',
      status: 'completed',
      icon: 'check'
    },
    {
      id: '3',
      title: 'In Secure Transit',
      description: 'Package is currently in our armored transport vehicle with GPS tracking active.',
      timestamp: '2024-09-05 14:22:00',
      location: 'Interstate Route - Encrypted Location',
      status: 'current',
      icon: 'truck'
    },
    {
      id: '4',
      title: 'Airport Security Transfer',
      description: 'Scheduled transfer to secure air cargo with military escort protocols.',
      timestamp: 'Estimated: 2024-09-05 18:00:00',
      location: 'JFK International Airport - Secure Wing',
      status: 'pending',
      icon: 'plane'
    },
    {
      id: '5',
      title: 'Delivery Preparation',
      description: 'Final authentication and secure delivery to recipient address.',
      timestamp: 'Estimated: 2024-09-06 11:00:00',
      location: 'VaultLine Facility - Los Angeles',
      status: 'pending',
      icon: 'package'
    }
  ];

  const handleTrack = async (trackingNum: string) => {
    setLoading(true);
    setTrackingNumber(trackingNum);

    // Simulate API call delay
    setTimeout(() => {
      // Mock validation - in real app, this would call Supabase RPC
      if (trackingNum === 'VL-DEMO-DEMO-DEMO') {
        setTrackingData(mockTrackingData);
        toast({
          title: "Tracking Data Retrieved",
          description: "Secure tracking information loaded successfully.",
        });
      } else {
        toast({
          title: "Tracking Not Found",
          description: "No shipment found with that tracking number.",
          variant: "destructive",
        });
        setTrackingData(null);
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative py-32 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(11, 29, 58, 0.85), rgba(59, 63, 71, 0.75)), url(${trackingCenterImage})` 
        }}
      >
        <div className="vaultline-section text-center text-white">
          <h1 className="vaultline-heading text-5xl md:text-6xl mb-6">
            Secure Tracking Portal
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Monitor your high-value shipment with real-time encrypted tracking data.
          </p>
        </div>
      </section>

      {/* Tracking Form Section */}
      <section className="vaultline-section">
        <TrackingForm onTrack={handleTrack} loading={loading} />
        
        {/* Demo Instructions */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="vaultline-card bg-vaultline-emerald/5 border border-vaultline-emerald/20">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-vaultline-emerald mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-vaultline-emerald mb-2">Demo Instructions</h4>
                <p className="text-sm text-muted-foreground">
                  Try the demo with tracking number: <code className="bg-muted px-2 py-1 rounded font-mono">VL-DEMO-DEMO-DEMO</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking Results */}
      {trackingData && (
        <section className="vaultline-section bg-muted/30">
          <div className="text-center mb-12">
            <h2 className="vaultline-heading text-3xl mb-4">Tracking Results</h2>
            <p className="text-muted-foreground">
              Shipment ID: <span className="font-mono font-bold">{trackingNumber}</span>
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Timeline events={trackingData} loading={loading} />
          </div>

          {/* Security Notice */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="vaultline-card bg-vaultline-deep-navy text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-6 w-6 text-vaultline-emerald" />
                <h3 className="vaultline-heading text-lg text-vaultline-emerald">Security Notice</h3>
              </div>
              <div className="space-y-2 text-sm text-gray-200">
                <p>• All location data is encrypted and approximate for security purposes</p>
                <p>• Real-time updates may be delayed up to 15 minutes for operational security</p>
                <p>• Emergency contact: +1 (555) VAULT-99 (24/7 secure operations)</p>
                <p>• This tracking session is logged for security and compliance purposes</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {loading && (
        <section className="vaultline-section">
          <div className="max-w-4xl mx-auto">
            <Timeline events={[]} loading={true} />
          </div>
        </section>
      )}
    </div>
  );
};

export default Track;