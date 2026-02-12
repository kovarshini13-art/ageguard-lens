import React, { useState, useRef } from 'react';
import { AgeProvider, useAge } from '@/contexts/AgeContext';
import MobileFrame from '@/components/MobileFrame';
import SplashScreen from '@/components/SplashScreen';
import CameraScreen from '@/components/CameraScreen';
import HomeLauncher from '@/components/HomeLauncher';
import AppRecommendations from '@/components/AppRecommendations';
import ScreenTimeStats from '@/components/ScreenTimeStats';
import AdminPanel from '@/components/AdminPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentScreen, isAdminMode, toggleAdminMode, setCurrentScreen } = useAge();
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showAdminHint, setShowAdminHint] = useState(false);

  const handleLogoDown = () => {
    longPressTimer.current = setTimeout(() => {
      toggleAdminMode();
      setCurrentScreen('admin');
      setShowAdminHint(false);
    }, 1500);
    setTimeout(() => setShowAdminHint(true), 500);
  };

  const handleLogoUp = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    setShowAdminHint(false);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'camera': return <CameraScreen />;
      case 'home': return <HomeLauncher />;
      case 'recommendations': return <AppRecommendations />;
      case 'stats': return <ScreenTimeStats />;
      case 'admin': return <AdminPanel />;
      default: return <SplashScreen />;
    }
  };

  const showLogo = currentScreen === 'home' || currentScreen === 'recommendations' || currentScreen === 'stats';

  return (
    <MobileFrame>
      <div className="relative h-full">
        {/* Admin trigger - long press logo */}
        {showLogo && (
          <div className="absolute top-0 right-4 z-50">
            <motion.button
              onPointerDown={handleLogoDown}
              onPointerUp={handleLogoUp}
              onPointerLeave={handleLogoUp}
              className="w-8 h-8 rounded-lg glass flex items-center justify-center"
              whileTap={{ scale: 0.9 }}
            >
              <Shield className="w-4 h-4 text-muted-foreground" />
            </motion.button>
            <AnimatePresence>
              {showAdminHint && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-10 text-[10px] text-muted-foreground whitespace-nowrap glass rounded-lg px-2 py-1"
                >
                  Hold to unlock admin...
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </MobileFrame>
  );
};

const Index: React.FC = () => (
  <AgeProvider>
    <AppContent />
  </AgeProvider>
);

export default Index;
