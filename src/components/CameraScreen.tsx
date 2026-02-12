import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAge, AgeGroup } from '@/contexts/AgeContext';
import { Camera, ScanFace, User, Baby, GraduationCap, Briefcase } from 'lucide-react';

const CameraScreen: React.FC = () => {
  const { setAgeGroup, setConfidenceScore, setCurrentScreen } = useAge();
  const [scanning, setScanning] = useState(false);
  const [detected, setDetected] = useState<AgeGroup>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [showConfidence, setShowConfidence] = useState(false);
  const [simulatedConfidence, setSimulatedConfidence] = useState(0);

  const startScan = () => {
    setScanning(true);
    setScanProgress(0);
    setDetected(null);
    setShowConfidence(false);
  };

  useEffect(() => {
    if (!scanning) return;
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          const groups: AgeGroup[] = ['child', 'teen', 'adult'];
          const result = groups[Math.floor(Math.random() * groups.length)];
          const confidence = 85 + Math.random() * 14;
          setDetected(result);
          setSimulatedConfidence(confidence);
          setConfidenceScore(confidence);
          setShowConfidence(true);
          setScanning(false);
          return 100;
        }
        return prev + 4;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [scanning, setConfidenceScore]);

  const confirmAge = () => {
    if (detected) {
      setAgeGroup(detected);
      setCurrentScreen('home');
    }
  };

  const modeConfig = {
    child: { label: 'Child Mode', sublabel: 'Age < 13', icon: Baby, gradient: 'gradient-child', textGlow: 'text-glow-child', color: 'text-child' },
    teen: { label: 'Teen Mode', sublabel: 'Age 13–17', icon: GraduationCap, gradient: 'gradient-teen', textGlow: 'text-glow-teen', color: 'text-teen' },
    adult: { label: 'Adult Mode', sublabel: 'Age 18+', icon: Briefcase, gradient: 'gradient-adult', textGlow: 'text-glow', color: 'text-adult' },
  };

  return (
    <div className="flex flex-col items-center h-full px-6 pt-6">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg font-bold text-foreground mb-1"
      >
        Age Detection
      </motion.h2>
      <p className="text-xs text-muted-foreground mb-6">Position your face within the frame</p>

      {/* Camera Viewfinder */}
      <div className="relative w-64 h-72 rounded-3xl bg-secondary overflow-hidden mb-6">
        {/* Simulated camera feed (gradient) */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-muted to-secondary" />

        {/* Scan lines animation */}
        {scanning && (
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-primary/80"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          />
        )}

        {/* Face outline */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={scanning ? { borderColor: ['hsl(174,72%,50%)', 'hsl(200,80%,55%)', 'hsl(174,72%,50%)'] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-32 h-40 rounded-[50%] border-2 border-dashed border-primary/40 flex items-center justify-center"
          >
            <ScanFace className="w-16 h-16 text-primary/30" />
          </motion.div>
        </div>

        {/* Corner brackets */}
        {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-6 h-6`}>
            <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0'} ${i < 2 ? 'top-0' : 'bottom-0'} w-full h-0.5 bg-primary/60`} />
            <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0'} ${i < 2 ? 'top-0' : 'bottom-0'} w-0.5 h-full bg-primary/60`} />
          </div>
        ))}
      </div>

      {/* Progress */}
      {scanning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-xs mb-4"
        >
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full gradient-primary rounded-full"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Analyzing facial features... {Math.round(scanProgress)}%
          </p>
        </motion.div>
      )}

      {/* Detection Result */}
      <AnimatePresence>
        {detected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full max-w-xs"
          >
            {(() => {
              const config = modeConfig[detected];
              const Icon = config.icon;
              return (
                <div className={`glass rounded-2xl p-5 text-center mb-4`}>
                  <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl ${config.gradient} flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className={`text-xl font-bold ${config.color} ${config.textGlow}`}>
                    {config.label} Activated
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{config.sublabel}</p>
                  {showConfidence && (
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <div className="h-1 flex-1 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${simulatedConfidence}%` }}
                          className={`h-full ${config.gradient} rounded-full`}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        {simulatedConfidence.toFixed(1)}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })()}

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={confirmAge}
              className="w-full py-3.5 rounded-2xl gradient-primary text-primary-foreground font-semibold text-sm"
            >
              Continue
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scan Button */}
      {!detected && !scanning && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={startScan}
          className="flex items-center gap-2 px-8 py-3.5 rounded-2xl gradient-primary text-primary-foreground font-semibold text-sm"
        >
          <Camera className="w-4 h-4" />
          Start Face Scan
        </motion.button>
      )}

      {/* Manual Selection */}
      {!scanning && !detected && (
        <div className="mt-6 w-full max-w-xs">
          <p className="text-xs text-muted-foreground text-center mb-3">Or select manually for demo:</p>
          <div className="flex gap-2">
            {(['child', 'teen', 'adult'] as AgeGroup[]).map(group => {
              if (!group) return null;
              const config = modeConfig[group];
              return (
                <motion.button
                  key={group}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setDetected(group);
                    setSimulatedConfidence(95);
                    setConfidenceScore(95);
                    setShowConfidence(true);
                  }}
                  className="flex-1 py-2.5 rounded-xl glass text-xs font-medium text-foreground capitalize"
                >
                  {group}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraScreen;
