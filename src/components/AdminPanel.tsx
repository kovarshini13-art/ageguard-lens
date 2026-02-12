import React from 'react';
import { motion } from 'framer-motion';
import { useAge, AgeGroup } from '@/contexts/AgeContext';
import { ArrowLeft, Shield, RotateCcw, Users, Clock, Settings } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const {
    ageGroup, setAgeGroup, screenTime, resetScreenTime,
    timeLimits, setTimeLimits, setCurrentScreen, toggleAdminMode, confidenceScore
  } = useAge();

  return (
    <div className="flex flex-col h-full px-5 pt-4 pb-8 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => { toggleAdminMode(); setCurrentScreen('home'); }}
          className="w-9 h-9 rounded-xl glass flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </motion.button>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-foreground">Admin Panel</h2>
          <p className="text-xs text-destructive font-medium">Restricted Access</p>
        </div>
        <div className="w-9 h-9 rounded-xl gradient-danger flex items-center justify-center">
          <Shield className="w-4 h-4 text-destructive-foreground" />
        </div>
      </div>

      {/* Change Age */}
      <div className="glass rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Change Age Mode</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Current: <span className="text-foreground font-medium capitalize">{ageGroup}</span> (confidence: {confidenceScore.toFixed(1)}%)</p>
        <div className="flex gap-2">
          {(['child', 'teen', 'adult'] as AgeGroup[]).map(group => (
            <motion.button
              key={group}
              whileTap={{ scale: 0.95 }}
              onClick={() => group && setAgeGroup(group)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-medium capitalize ${ageGroup === group
                ? group === 'child' ? 'gradient-child text-primary-foreground' : group === 'teen' ? 'gradient-teen text-primary-foreground' : 'gradient-adult text-primary-foreground'
                : 'bg-secondary text-secondary-foreground'
                }`}
            >
              {group}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Screen Time */}
      <div className="glass rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Screen Time</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-secondary rounded-xl p-3">
            <p className="text-[10px] text-muted-foreground">Daily</p>
            <p className="text-lg font-bold text-foreground">{screenTime.daily}m</p>
          </div>
          <div className="bg-secondary rounded-xl p-3">
            <p className="text-[10px] text-muted-foreground">Session</p>
            <p className="text-lg font-bold text-foreground">{screenTime.session}m</p>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={resetScreenTime}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl gradient-danger text-destructive-foreground text-xs font-medium"
        >
          <RotateCcw className="w-3 h-3" />
          Reset Screen Time
        </motion.button>
      </div>

      {/* Time Limits */}
      <div className="glass rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <Settings className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Time Limits</h3>
        </div>
        {[
          { label: 'Child Limit', key: 'child' as const, value: timeLimits.child },
          { label: 'Teen Limit', key: 'teen' as const, value: timeLimits.teen },
        ].map(item => (
          <div key={item.key} className="mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="text-xs font-mono text-foreground">{item.value}m</p>
            </div>
            <input
              type="range"
              min={15}
              max={240}
              step={15}
              value={item.value}
              onChange={e => setTimeLimits({ ...timeLimits, [item.key]: Number(e.target.value) })}
              className="w-full h-1.5 rounded-full bg-secondary appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            />
          </div>
        ))}
      </div>

      {/* Usage Stats */}
      <div className="glass rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Settings className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Usage Summary</h3>
        </div>
        <div className="space-y-2 text-xs">
          {[
            { label: 'Last Reset', value: screenTime.lastReset },
            { label: 'Current Mode', value: ageGroup?.toUpperCase() || 'N/A' },
            { label: 'AI Confidence', value: `${confidenceScore.toFixed(1)}%` },
            { label: 'Restricted Apps', value: ageGroup === 'child' ? '4 blocked' : ageGroup === 'teen' ? '1 blocked' : '0 blocked' },
          ].map(row => (
            <div key={row.label} className="flex justify-between py-1.5 border-b border-border/50 last:border-0">
              <span className="text-muted-foreground">{row.label}</span>
              <span className="font-medium text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
