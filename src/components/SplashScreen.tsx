import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAge } from '@/contexts/AgeContext';
import { Shield, Eye } from 'lucide-react';

const SplashScreen: React.FC = () => {
  const { setCurrentScreen } = useAge();

  useEffect(() => {
    const timer = setTimeout(() => setCurrentScreen('camera'), 2500);
    return () => clearTimeout(timer);
  }, [setCurrentScreen]);

  return (
    <div className="flex flex-col items-center justify-center h-full px-8">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative mb-8"
      >
        <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center box-glow">
          <Shield className="w-12 h-12 text-primary-foreground" />
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center"
        >
          <Eye className="w-4 h-4 text-primary" />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-black text-foreground tracking-tight text-glow"
      >
        LifeLens
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-muted-foreground text-sm mt-3 text-center"
      >
        AI-Powered Age-Aware Digital Safety
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-16 flex gap-1.5"
      >
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-primary"
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default SplashScreen;
