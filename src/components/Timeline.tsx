import React from 'react';
import { Check, Clock, Truck, Plane, Shield, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  location: string;
  status: 'completed' | 'current' | 'pending';
  icon?: 'package' | 'truck' | 'plane' | 'shield' | 'check';
}

interface TimelineProps {
  events: TimelineEvent[];
  loading?: boolean;
}

const Timeline: React.FC<TimelineProps> = ({ events, loading = false }) => {
  const getIcon = (iconType: string = 'package', status: string) => {
    const iconMap = {
      package: Package,
      truck: Truck,
      plane: Plane,
      shield: Shield,
      check: Check,
    };

    const IconComponent = iconMap[iconType as keyof typeof iconMap] || Package;
    
    return (
      <div className={cn(
        "flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300",
        status === 'completed' 
          ? 'bg-vaultline-emerald border-vaultline-emerald text-white' 
          : status === 'current'
          ? 'bg-vaultline-amber border-vaultline-amber text-white animate-pulse'
          : 'bg-muted border-border text-muted-foreground'
      )}>
        <IconComponent className="h-6 w-6" />
      </div>
    );
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex animate-pulse">
            <div className="flex flex-col items-center mr-6">
              <div className="w-12 h-12 bg-muted rounded-full"></div>
              <div className="w-0.5 h-16 bg-muted mt-2"></div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-6 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      {events.map((event, index) => (
        <div key={event.id} className="flex relative">
          {/* Timeline Line */}
          {index < events.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
          )}
          
          {/* Icon */}
          <div className="flex flex-col items-center mr-6">
            {getIcon(event.icon, event.status)}
          </div>

          {/* Content */}
          <div className="flex-1 pb-8">
            <div className="vaultline-card">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-vaultline-deep-navy">
                  {event.title}
                </h3>
                <StatusBadge status={event.status} />
              </div>
              
              <p className="text-muted-foreground mb-3">
                {event.description}
              </p>
              
              <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-muted-foreground">
                <span className="font-medium">📍 {event.location}</span>
                <span className="font-mono">🕒 {event.timestamp}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

interface StatusBadgeProps {
  status: 'completed' | 'current' | 'pending';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles = {
    completed: 'bg-vaultline-emerald/10 text-vaultline-emerald border-vaultline-emerald/20',
    current: 'bg-vaultline-amber/10 text-vaultline-amber border-vaultline-amber/20 animate-pulse',
    pending: 'bg-muted text-muted-foreground border-border',
  };

  const labels = {
    completed: 'Completed',
    current: 'In Progress',
    pending: 'Pending',
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border",
      styles[status]
    )}>
      {labels[status]}
    </span>
  );
};

export { Timeline, StatusBadge };
export type { TimelineEvent };