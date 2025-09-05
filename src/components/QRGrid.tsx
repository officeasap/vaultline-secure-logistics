import React, { useState } from 'react';
import { Copy, CheckCircle, Bitcoin, Wallet, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CryptoPaymentOption {
  id: string;
  name: string;
  symbol: string;
  address: string;
  qrCode: string;
  icon: React.ReactNode;
  network?: string;
}

const QRGrid = () => {
  const [copiedAddress, setCopiedAddress] = useState<string>('');
  const { toast } = useToast();

  const cryptoOptions: CryptoPaymentOption[] = [
    {
      id: 'btc',
      name: 'Bitcoin',
      symbol: 'BTC',
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      qrCode: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudGVyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjEyIiBmaWxsPSIjMzMzIj5CVEMgUVI8L3RleHQ+PC9zdmc+',
      icon: <Bitcoin className="h-6 w-6" />,
      network: 'Bitcoin Network'
    },
    {
      id: 'eth',
      name: 'Ethereum',
      symbol: 'ETH',
      address: '0x742D35Cc6634C0532925A3b8D027e893C3c2c19A',
      qrCode: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudGVyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjEyIiBmaWxsPSIjMzMzIj5FVEggUVI8L3RleHQ+PC9zdmc+',
      icon: <Wallet className="h-6 w-6" />,
      network: 'Ethereum Network'
    },
    {
      id: 'usdt',
      name: 'Tether',
      symbol: 'USDT',
      address: '0x742D35Cc6634C0532925A3b8D027e893C3c2c19A',
      qrCode: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudGVyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjEyIiBmaWxsPSIjMzMzIj5VU0RUIFFSPC90ZXh0Pjwvc3ZnPg==',
      icon: <DollarSign className="h-6 w-6" />,
      network: 'ERC-20 (Ethereum)'
    }
  ];

  const copyToClipboard = async (address: string, symbol: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedAddress(address);
      toast({
        title: "Address Copied",
        description: `${symbol} address copied to clipboard`,
      });
      setTimeout(() => setCopiedAddress(''), 2000);
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Please copy the address manually",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="vaultline-heading text-3xl mb-4">Cryptocurrency Payment</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Send payment to any of the addresses below. Transactions are monitored in real-time 
          with military-grade security protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cryptoOptions.map((option) => (
          <div key={option.id} className="vaultline-card text-center">
            <div className="flex items-center justify-center mb-4 space-x-2">
              <div className="p-3 bg-vaultline-deep-navy rounded-full text-white">
                {option.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg">{option.name}</h3>
                <p className="text-sm text-muted-foreground">{option.symbol}</p>
              </div>
            </div>

            {/* QR Code */}
            <div className="mb-6 flex justify-center">
              <div className="p-4 bg-white rounded-xl border-2 border-border shadow-inner">
                <img 
                  src={option.qrCode} 
                  alt={`${option.symbol} QR Code`}
                  className="w-32 h-32"
                />
              </div>
            </div>

            {/* Network Info */}
            {option.network && (
              <div className="mb-4 p-2 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  Network: {option.network}
                </p>
              </div>
            )}

            {/* Address */}
            <div className="mb-4">
              <p className="text-xs text-muted-foreground mb-2">Wallet Address:</p>
              <div className="p-3 bg-muted/30 rounded-lg font-mono text-sm break-all border">
                {option.address}
              </div>
            </div>

            {/* Copy Button */}
            <Button
              onClick={() => copyToClipboard(option.address, option.symbol)}
              variant="outline"
              className="w-full"
              disabled={copiedAddress === option.address}
            >
              {copiedAddress === option.address ? (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Address
                </>
              )}
            </Button>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="vaultline-card bg-vaultline-deep-navy text-white">
        <h3 className="vaultline-heading text-xl mb-4 text-vaultline-emerald">Payment Instructions</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start space-x-2">
            <span className="font-bold text-vaultline-amber">1.</span>
            <span>Copy the wallet address or scan the QR code for your preferred cryptocurrency</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="font-bold text-vaultline-amber">2.</span>
            <span>Send the exact amount as quoted in your secure logistics agreement</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="font-bold text-vaultline-amber">3.</span>
            <span>Confirmation typically takes 10-60 minutes depending on network congestion</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="font-bold text-vaultline-amber">4.</span>
            <span>You will receive encrypted notification once payment is confirmed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRGrid;