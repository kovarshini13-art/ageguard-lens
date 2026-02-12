import React from 'react';
import { motion } from 'framer-motion';
import { useAge } from '@/contexts/AgeContext';
import { ArrowLeft, Clock, BarChart3, TrendingUp } from 'lucide-react';

const weekData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 62 },
  { day: 'Wed', minutes: 38 },
  { day: 'Thu', minutes: 55 },
  { day: 'Fri', minutes: 70 },
  { day: 'Sat', minutes: 90 },
  { day: 'Sun', minutes: 30 },
];

const ScreenTimeStats: React.FC = () => {
  const { ageGroup, screenTime, timeLimits, setCurrentScreen } = useAge();
  const gradientClass = ageGroup === 'child' ? 'gradient-child' : ageGroup === 'teen' ? 'gradient-teen' : 'gradient-adult';
  const modeColor = ageGroup === 'child' ? 'text-child' : ageGroup === 'teen' ? 'text-teen' : 'text-adult';
  const limit = ageGroup === 'child' ? timeLimits.child : ageGroup === 'teen' ? timeLimits.teen : null;
  const maxBar = Math.max(...weekData.map(d => d.minutes));

  return (
    <div className="flex flex-col h-full px-5 pt-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setCurrentScreen('home')}
          className="w-9 h-9 rounded-xl glass flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </motion.button>
        <div>
          <h2 className="text-lg font-bold text-foreground">Screen Time</h2>
          <p className={`text-xs ${modeColor}`}>Usage Statistics</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: 'Today', value: `${screenTime.daily}m`, icon: Clock, sub: limit ? `Limit: ${limit}m` : 'No limit' },
          { label: 'Session', value: `${screenTime.session}m`, icon: TrendingUp, sub: 'Current' },
          { label: 'Weekly Avg', value: '56m', icon: BarChart3, sub: 'Last 7 days' },
          { label: 'Most Used', value: 'Education', icon: BarChart3, sub: 'Top app' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-4"
            >
              <Icon className={`w-4 h-4 ${modeColor} mb-2`} />
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
              <p className="text-[10px] text-muted-foreground/60">{stat.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Weekly Chart */}
      <div className="glass rounded-2xl p-4 mb-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Weekly Usage</h3>
        <div className="flex items-end justify-between gap-2 h-32">
          {weekData.map((d, i) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.minutes / maxBar) * 100}%` }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`w-full rounded-t-lg ${gradientClass} min-h-[4px]`}
              />
              <span className="text-[10px] text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="mt-auto pt-6 flex justify-around">
        {[
          { label: 'Home', screen: 'home' },
          { label: 'Discover', screen: 'recommendations' },
          { label: 'Stats', screen: 'stats' },
        ].map(nav => (
          <motion.button
            key={nav.label}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCurrentScreen(nav.screen)}
            className={`text-xs font-medium px-4 py-2 rounded-xl ${nav.screen === 'stats' ? `${gradientClass} text-primary-foreground` : 'text-muted-foreground'}`}
          >
            {nav.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ScreenTimeStats;
