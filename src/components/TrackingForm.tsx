import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TrackingFormProps {
  onTrack: (trackingNumber: string) => void;
  loading?: boolean;
}

const TrackingForm: React.FC<TrackingFormProps> = ({ onTrack, loading = false }) => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!trackingNumber.trim()) {
      toast({
        title: "Security Alert",
        description: "Please enter a valid tracking number.",
        variant: "destructive",
      });
      return;
    }

    // Basic validation for VaultLine tracking format (VL-XXXX-XXXX-XXXX)
    const trackingPattern = /^VL-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    if (!trackingPattern.test(trackingNumber.toUpperCase())) {
      toast({
        title: "Invalid Format",
        description: "VaultLine tracking numbers follow format: VL-XXXX-XXXX-XXXX",
        variant: "destructive",
      });
      return;
    }

    onTrack(trackingNumber.toUpperCase());
  };

  return (
    <div className="vaultline-card max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <Shield className="h-12 w-12 text-vaultline-emerald" />
        </div>
        <h2 className="vaultline-heading text-2xl mb-2">Secure Tracking Portal</h2>
        <p className="text-muted-foreground">
          Enter your VaultLine tracking number to access encrypted shipment data
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            type="text"
            placeholder="VL-XXXX-XXXX-XXXX"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="vaultline-input pl-12 text-center font-mono tracking-wider text-lg"
            maxLength={17}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </div>

        <Button
          type="submit"
          className="vaultline-button-primary w-full text-lg py-6"
          disabled={loading}
        >
          {loading ? 'Authenticating...' : 'Track Secure Shipment'}
        </Button>
      </form>

      <div className="mt-6 p-4 bg-muted/50 rounded-xl">
        <p className="text-sm text-muted-foreground text-center">
          <Shield className="inline h-4 w-4 mr-1" />
          Your tracking data is encrypted with military-grade AES-256 security
        </p>
      </div>
    </div>
  );
};

export default TrackingForm;