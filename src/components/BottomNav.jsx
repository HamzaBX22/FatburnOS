import React from 'react';
import { useLang } from '../context/LangContext';
import { Flame, Salad, Dumbbell, User, LayoutGrid, Bot } from 'lucide-react';

const NAVS = [
  { id: 'rules', labelKey: 'tabRules', icon: Flame },
  { id: 'fooddiary', labelKey: 'tabFoodDiary', icon: Salad },
  { id: 'workout', labelKey: 'tabWorkout', icon: Dumbbell },
  { id: 'profile', labelKey: 'tabProfile', icon: User },
  { id: 'coach', labelKey: 'tabCoach', icon: Bot },
  { id: 'menu', labelKey: 'tabMenu', icon: LayoutGrid },
];

export default function BottomNav({ activeTab, setActiveTab }) {
  const { t } = useLang();
  return (
    <div className="bottom-nav-outer">
      <div className="bottom-nav">
        {NAVS.map((n) => {
          const Icon = n.icon;
          // Determine if this nav item should be highlighted.
          // If activeTab is 'menu', highlight 'menu'.
          // But if activeTab is a sub-tab that isn't in NAVS, we could highlight 'menu' as well,
          // or just leave none highlighted if they are deep inside.
          const isMainActive = activeTab === n.id;
          const isMenuState = !NAVS.find(nav => nav.id === activeTab) && n.id === 'menu';
          const isActive = isMainActive || isMenuState;

          return (
            <button key={n.id} className={`bnav ${isActive ? 'on' : ''}`} onClick={() => setActiveTab(n.id)}>
              <div className="bnav-icon"><Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} /></div>
              {t(n.labelKey)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
