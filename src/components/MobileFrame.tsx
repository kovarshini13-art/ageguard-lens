import React from 'react';
import { useAge } from '@/contexts/AgeContext';
import { Battery, Wifi, Signal } from 'lucide-react';

const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { ageGroup } = useAge();

  const modeColor = ageGroup === 'child' ? 'text-child' : ageGroup === 'teen' ? 'text-teen' : 'text-adult';

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-background rounded-[3rem] border-2 border-border overflow-hidden shadow-2xl">
        {/* Status Bar */}
        <div className="flex items-center justify-between px-8 pt-3 pb-1 text-xs">
          <span className={`font-semibold ${modeColor}`}>
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 text-muted-foreground" />
            <Wifi className="w-3.5 h-3.5 text-muted-foreground" />
            <Battery className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
        {/* Content */}
        <div className="h-[calc(100%-40px)] overflow-y-auto">
          {children}
        </div>
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-muted-foreground/30" />
      </div>
    </div>
  );
};

export default MobileFrame;
