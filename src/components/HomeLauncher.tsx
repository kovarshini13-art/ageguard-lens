import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAge } from '@/contexts/AgeContext';
import {
  Youtube, Instagram, MessageCircle, Globe, BookOpen, Gamepad2,
  Lock, X, Shield
} from 'lucide-react';

interface AppItem {
  name: string;
  icon: React.ElementType;
  color: string;
  restricted: { child: boolean; teen: boolean; adult: boolean };
}

const apps: AppItem[] = [
  { name: 'YouTube', icon: Youtube, color: 'bg-red-500', restricted: { child: true, teen: false, adult: false } },
  { name: 'Instagram', icon: Instagram, color: 'bg-gradient-to-br from-purple-500 to-pink-500', restricted: { child: true, teen: true, adult: false } },
  { name: 'WhatsApp', icon: MessageCircle, color: 'bg-green-500', restricted: { child: true, teen: false, adult: false } },
  { name: 'Chrome', icon: Globe, color: 'bg-blue-500', restricted: { child: true, teen: false, adult: false } },
  { name: 'Education', icon: BookOpen, color: 'bg-emerald-500', restricted: { child: false, teen: false, adult: false } },
  { name: 'Games', icon: Gamepad2, color: 'bg-orange-500', restricted: { child: true, teen: false, adult: false } },
];

const HomeLauncher: React.FC = () => {
  const { ageGroup, screenTime, isTimeLimitReached, timeLimits, setCurrentScreen } = useAge();
  const [blockedApp, setBlockedApp] = useState<string | null>(null);
  const [showTimeWarning, setShowTimeWarning] = useState(false);

  const isRestricted = (app: AppItem) => {
    if (!ageGroup || ageGroup === 'adult') return false;
    return app.restricted[ageGroup];
  };

  const handleAppClick = (app: AppItem) => {
    if (isTimeLimitReached && ageGroup !== 'adult') {
      setShowTimeWarning(true);
      return;
    }
    if (isRestricted(app)) {
      setBlockedApp(app.name);
    }
  };

  const modeLabel = ageGroup === 'child' ? 'Child Mode' : ageGroup === 'teen' ? 'Teen Mode' : 'Adult Mode';
  const modeColor = ageGroup === 'child' ? 'text-child' : ageGroup === 'teen' ? 'text-teen' : 'text-adult';
  const limit = ageGroup === 'child' ? timeLimits.child : ageGroup === 'teen' ? timeLimits.teen : null;
  const progress = limit ? Math.min((screenTime.daily / limit) * 100, 100) : 0;
  const gradientClass = ageGroup === 'child' ? 'gradient-child' : ageGroup === 'teen' ? 'gradient-teen' : 'gradient-adult';

  return (
    <div className="flex flex-col h-full px-5 pt-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className={`text-sm font-semibold ${modeColor}`}>{modeLabel}</h2>
          <p className="text-xs text-muted-foreground">Smart Launcher</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Screen Time</p>
          <p className="text-sm font-bold text-foreground">{screenTime.daily}m{limit ? ` / ${limit}m` : ''}</p>
        </div>
      </div>

      {/* Screen Time Bar */}
      {limit && (
        <div className="mb-6">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${progress >= 90 ? 'gradient-danger' : gradientClass}`}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      )}

      {/* App Grid */}
      <div className="grid grid-cols-3 gap-4">
        {apps.map((app, i) => {
          const restricted = isRestricted(app);
          const Icon = app.icon;
          return (
            <motion.button
              key={app.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleAppClick(app)}
              className="flex flex-col items-center gap-2 relative"
            >
              <div className={`relative w-16 h-16 rounded-2xl ${app.color} flex items-center justify-center ${restricted ? 'opacity-40' : ''}`}>
                <Icon className="w-7 h-7 text-foreground" />
                {restricted && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-destructive flex items-center justify-center"
                  >
                    <Lock className="w-3 h-3 text-destructive-foreground" />
                  </motion.div>
                )}
              </div>
              <span className={`text-[11px] ${restricted ? 'text-muted-foreground' : 'text-foreground'}`}>{app.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto pt-6 flex justify-around">
        {[
          { label: 'Home', screen: 'home', active: true },
          { label: 'Discover', screen: 'recommendations', active: false },
          { label: 'Stats', screen: 'stats', active: false },
        ].map(nav => (
          <motion.button
            key={nav.label}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCurrentScreen(nav.screen)}
            className={`text-xs font-medium px-4 py-2 rounded-xl ${nav.active ? `${gradientClass} text-primary-foreground` : 'text-muted-foreground'}`}
          >
            {nav.label}
          </motion.button>
        ))}
      </div>

      {/* Blocked App Modal */}
      <AnimatePresence>
        {blockedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/90 flex items-center justify-center p-8 z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="glass rounded-3xl p-6 text-center w-full max-w-xs"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-danger flex items-center justify-center">
                <Shield className="w-8 h-8 text-destructive-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Access Restricted</h3>
              <p className="text-sm text-muted-foreground mb-5">
                <span className="font-semibold text-foreground">{blockedApp}</span> requires adult permission to open.
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setBlockedApp(null)}
                className="flex items-center gap-2 mx-auto px-6 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium"
              >
                <X className="w-4 h-4" /> Dismiss
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Time Limit Warning */}
      <AnimatePresence>
        {showTimeWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/95 flex items-center justify-center p-8 z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="glass rounded-3xl p-6 text-center w-full max-w-xs"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-danger flex items-center justify-center">
                <Lock className="w-8 h-8 text-destructive-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Daily Limit Reached</h3>
              <p className="text-sm text-muted-foreground mb-5">
                You've used {screenTime.daily} minutes today. Ask an adult to extend your time.
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowTimeWarning(false)}
                className="px-6 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium"
              >
                OK
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomeLauncher;
