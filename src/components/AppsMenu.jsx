import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';
import {
  Flame, Salad, Dumbbell, Utensils, BarChart2,
  TrendingUp, Bot, Timer, Calculator, Award,
  User, Scale, CookingPot, BookOpen, ClipboardList,
  Wrench, Ruler, Moon, Smile, Target, CheckSquare, Quote
} from 'lucide-react';
import { playClick } from '../utils/sounds';

const CATEGORIES = [
  {
    title: { bn: 'ড্যাশবোর্ড ও রুটিন', en: 'Dashboard & Routine' },
    items: [
      { id: 'rules', k: 'tabRules', icon: Flame, color: '#E8380D' },
      { id: 'track', k: 'tabTrack', icon: BarChart2, color: '#3498DB' },
      { id: 'progress', k: 'tabChart', icon: TrendingUp, color: '#2ECC71' },
      { id: 'badges', k: 'tabBadges', icon: Award, color: '#F39C12' },
    ]
  },
  {
    title: { bn: 'খাবার ও পুষ্টি', en: 'Food & Nutrition' },
    items: [
      { id: 'fooddiary', k: 'tabFoodDiary', icon: ClipboardList, color: '#9B59B6' },
      { id: 'diet', k: 'tabDiet', icon: Utensils, color: '#E67E22' },
      { id: 'food', k: 'tabFood', icon: Salad, color: '#1ABC9C' },
      { id: 'deficit', k: 'tabDeficit', icon: Target, color: '#E8380D' },
      { id: 'recipes', k: 'tabRecipes', icon: CookingPot, color: '#D35400' },
    ]
  },
  {
    title: { bn: 'ওয়ার্কআউট ও ফিটনেস', en: 'Workout & Fitness' },
    items: [
      { id: 'workout', k: 'tabWorkout', icon: Dumbbell, color: '#34495E' },
      { id: 'wocomplete', k: 'tabWoComplete', icon: CheckSquare, color: '#27AE60' },
      { id: 'workoutbuilder', k: 'tabWorkoutBuilder', icon: Wrench, color: '#2980B9' },
      { id: 'timer', k: 'tabTimer', icon: Timer, color: '#8E44AD' },
      { id: 'exguide', k: 'tabExGuide', icon: BookOpen, color: '#16A085' },
    ]
  },
  {
    title: { bn: 'ট্র্যাকিং ও বডি মেজারমেন্ট', en: 'Tracking & Measurement' },
    items: [
      { id: 'weight', k: 'tabWeight', icon: Scale, color: '#F1C40F' },
      { id: 'measure', k: 'tabMeasure', icon: Ruler, color: '#E74C3C' },
      { id: 'bmi', k: 'tabBmi', icon: Calculator, color: '#3498DB' },
      { id: 'sleep', k: 'tabSleep', icon: Moon, color: '#9B59B6' },
      { id: 'mood', k: 'tabMood', icon: Smile, color: '#F39C12' },
    ]
  },
  {
    title: { bn: 'সহকারী ও অন্যান্য', en: 'Assistant & Others' },
    items: [
      { id: 'coach', k: 'tabCoach', icon: Bot, color: '#3498DB' },
      { id: 'quotes', k: 'tabQuotes', icon: Quote, color: '#E8380D' },
      { id: 'profile', k: 'tabProfile', icon: User, color: '#7F8C8D' },
    ]
  }
];

export default function AppsMenu({ setActiveTab }) {
  const { t, lang } = useLang();

  const handleOpen = (id) => {
    playClick();
    setActiveTab(id);
  };

  return (
    <div className="page" style={{ paddingBottom: 100 }}>
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">{lang === 'bn' ? 'সকল ফিচার' : 'All Features'}</div>
      </div>

      {CATEGORIES.map((cat, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
          className="glass-card" style={{ marginBottom: 16, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', marginBottom: 14, letterSpacing: 0.5 }}>
            {cat.title[lang]}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {cat.items.map(item => (
              <motion.button key={item.id} whileTap={{ scale: 0.9 }} onClick={() => handleOpen(item.id)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0
                }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 16,
                  background: `${item.color}15`, border: `1px solid ${item.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s',
                }}>
                  <item.icon size={22} color={item.color} strokeWidth={2} />
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--ink2)', textAlign: 'center', lineHeight: 1.2 }}>
                  {t(item.k)}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
