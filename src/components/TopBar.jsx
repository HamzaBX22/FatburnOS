import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { Sun, Moon } from 'lucide-react';

export default function TopBar({ streakCount }) {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLang();

  const DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const MONTHS = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
  const now = new Date();
  const dateStr = `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]}`;

  return (
    <div className="topbar">
      <div className="topbar-row1">
        <div className="brand"><div className="brand-dot"></div>{t('appName')}</div>
        <div className="topbar-actions">
          <div className="date-pill">{dateStr}</div>
          <button className="theme-toggle" onClick={toggleTheme} title={isDark ? t('lightMode') : t('darkMode')}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
      <div className="streak-row">
        <span className="streak-label">{t('streak')}</span>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className={`s-pip ${i < streakCount ? 'on' : ''}`} />
        ))}
        <span className="streak-count">{streakCount} {t('days')}</span>
      </div>
    </div>
  );
}
