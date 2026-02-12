import React from 'react';
import { motion } from 'framer-motion';
import { useAge } from '@/contexts/AgeContext';
import { Download, ArrowLeft, BookOpen, Code, Briefcase, Sparkles } from 'lucide-react';

interface AppRec {
  name: string;
  desc: string;
  icon: React.ElementType;
}

const recommendations: Record<string, AppRec[]> = {
  child: [
    { name: 'Khan Academy Kids', desc: 'Fun learning activities for young minds', icon: BookOpen },
    { name: 'Duolingo', desc: 'Learn languages through interactive games', icon: Sparkles },
    { name: 'Math Games', desc: 'Practice math with exciting challenges', icon: BookOpen },
    { name: 'Story Books', desc: 'Interactive stories and reading adventures', icon: BookOpen },
  ],
  teen: [
    { name: 'Coursera', desc: 'World-class courses from top universities', icon: Code },
    { name: 'Udemy', desc: 'Skills for your future career', icon: Code },
    { name: 'Skillshare', desc: 'Creative classes taught by experts', icon: Sparkles },
    { name: 'Coding Apps', desc: 'Learn to code with hands-on projects', icon: Code },
  ],
  adult: [
    { name: 'LinkedIn', desc: 'Professional networking and opportunities', icon: Briefcase },
    { name: 'Notion', desc: 'All-in-one productivity workspace', icon: Briefcase },
    { name: 'Finance Tracker', desc: 'Manage budgets and investments', icon: Briefcase },
    { name: 'Health Apps', desc: 'Track fitness and wellness goals', icon: Sparkles },
  ],
};

const AppRecommendations: React.FC = () => {
  const { ageGroup, setCurrentScreen } = useAge();
  const recs = recommendations[ageGroup || 'adult'];
  const gradientClass = ageGroup === 'child' ? 'gradient-child' : ageGroup === 'teen' ? 'gradient-teen' : 'gradient-adult';
  const modeColor = ageGroup === 'child' ? 'text-child' : ageGroup === 'teen' ? 'text-teen' : 'text-adult';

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
          <h2 className="text-lg font-bold text-foreground">Recommended For You</h2>
          <p className={`text-xs ${modeColor}`}>Curated for your age group</p>
        </div>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3">
        {recs.map((app, i) => {
          const Icon = app.icon;
          return (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-4 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl ${gradientClass} flex items-center justify-center shrink-0`}>
                <Icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground">{app.name}</h3>
                <p className="text-xs text-muted-foreground truncate">{app.desc}</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className={`px-3 py-1.5 rounded-lg ${gradientClass} text-primary-foreground text-xs font-medium flex items-center gap-1`}
              >
                <Download className="w-3 h-3" />
                Install
              </motion.button>
            </motion.div>
          );
        })}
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
            className={`text-xs font-medium px-4 py-2 rounded-xl ${nav.screen === 'recommendations' ? `${gradientClass} text-primary-foreground` : 'text-muted-foreground'}`}
          >
            {nav.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default AppRecommendations;
