import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

export type AgeGroup = 'child' | 'teen' | 'adult' | null;

interface ScreenTimeData {
  daily: number; // minutes
  session: number; // minutes
  lastReset: string;
}

interface AgeContextType {
  ageGroup: AgeGroup;
  setAgeGroup: (group: AgeGroup) => void;
  confidenceScore: number;
  setConfidenceScore: (score: number) => void;
  screenTime: ScreenTimeData;
  incrementScreenTime: () => void;
  resetScreenTime: () => void;
  isTimeLimitReached: boolean;
  timeLimits: { child: number; teen: number };
  setTimeLimits: (limits: { child: number; teen: number }) => void;
  isAdminMode: boolean;
  toggleAdminMode: () => void;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
}

const AgeContext = createContext<AgeContextType | undefined>(undefined);

export const AgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(null);
  const [confidenceScore, setConfidenceScore] = useState(0);
  const [screenTime, setScreenTime] = useState<ScreenTimeData>({
    daily: 0,
    session: 0,
    lastReset: new Date().toDateString(),
  });
  const [timeLimits, setTimeLimits] = useState({ child: 60, teen: 120 });
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('splash');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isTimeLimitReached = ageGroup === 'child'
    ? screenTime.daily >= timeLimits.child
    : ageGroup === 'teen'
      ? screenTime.daily >= timeLimits.teen
      : false;

  const incrementScreenTime = useCallback(() => {
    setScreenTime(prev => ({
      ...prev,
      daily: prev.daily + 1,
      session: prev.session + 1,
    }));
  }, []);

  const resetScreenTime = useCallback(() => {
    setScreenTime({
      daily: 0,
      session: 0,
      lastReset: new Date().toDateString(),
    });
  }, []);

  const toggleAdminMode = useCallback(() => {
    setIsAdminMode(prev => !prev);
  }, []);

  // Simulate screen time counting (1 minute every 10 seconds for demo)
  useEffect(() => {
    if (ageGroup && currentScreen === 'home') {
      intervalRef.current = setInterval(() => {
        setScreenTime(prev => ({
          ...prev,
          daily: prev.daily + 1,
          session: prev.session + 1,
        }));
      }, 10000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [ageGroup, currentScreen]);

  return (
    <AgeContext.Provider value={{
      ageGroup, setAgeGroup,
      confidenceScore, setConfidenceScore,
      screenTime, incrementScreenTime, resetScreenTime,
      isTimeLimitReached, timeLimits, setTimeLimits,
      isAdminMode, toggleAdminMode,
      currentScreen, setCurrentScreen,
    }}>
      {children}
    </AgeContext.Provider>
  );
};

export const useAge = () => {
  const context = useContext(AgeContext);
  if (!context) throw new Error('useAge must be used within AgeProvider');
  return context;
};
