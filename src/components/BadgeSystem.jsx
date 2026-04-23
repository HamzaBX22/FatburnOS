import React from 'react';
import { motion } from 'framer-motion';

const BADGES = [
  { id: 'first_rule', emoji: '🔥', name: 'প্রথম পদক্ষেপ', desc: '১টি নিয়ম মানুন', threshold: (s) => s.totalRulesEver >= 1 },
  { id: 'half_rules', emoji: '⚡', name: 'হাফ ওয়ে', desc: 'একদিনে ৭টি নিয়ম মানুন', threshold: (s) => s.maxRulesInDay >= 7 },
  { id: 'all_rules', emoji: '👑', name: 'ফুল কমপ্লিট', desc: 'একদিনে ১৪টি নিয়ম মানুন', threshold: (s) => s.maxRulesInDay >= 14 },
  { id: 'hydrated', emoji: '💧', name: 'হাইড্রেটেড', desc: 'পানির লক্ষ্য পূরণ করুন', threshold: (s) => s.waterGoalHit >= 1 },
  { id: 'streak3', emoji: '🔥', name: '৩ দিন স্ট্রিক', desc: 'টানা ৩ দিন লক্ষ্য পূরণ', threshold: (s) => s.streak >= 3 },
  { id: 'streak7', emoji: '💎', name: '৭ দিন স্ট্রিক', desc: 'টানা ৭ দিন লক্ষ্য পূরণ', threshold: (s) => s.streak >= 7 },
  { id: 'bmi_check', emoji: '📊', name: 'স্ব-মূল্যায়ন', desc: 'BMI চেক করুন', threshold: (s) => s.bmiChecked },
  { id: 'timer_used', emoji: '⏱️', name: 'টাইম কিপার', desc: 'টাইমার ব্যবহার করুন', threshold: (s) => s.timerUsed },
  { id: 'chat_used', emoji: '🤖', name: 'AI বন্ধু', desc: 'কোচের সাথে কথা বলুন', threshold: (s) => s.chatUsed },
];

function getLevel(xp) {
  if (xp >= 500) return { level: 5, name: 'ফ্যাট বার্নিং মাস্টার', next: 999, prev: 500 };
  if (xp >= 300) return { level: 4, name: 'ফিটনেস ওয়ারিয়র', next: 500, prev: 300 };
  if (xp >= 150) return { level: 3, name: 'ডিসিপ্লিন্ড', next: 300, prev: 150 };
  if (xp >= 50) return { level: 2, name: 'মোটিভেটেড', next: 150, prev: 50 };
  return { level: 1, name: 'বিগিনার', next: 50, prev: 0 };
}

export default function BadgeSystem({ stats }) {
  const earnedCount = BADGES.filter(b => b.threshold(stats)).length;
  const xp = earnedCount * 60 + (stats.streak || 0) * 10 + (stats.totalRulesEver || 0) * 2;
  const levelInfo = getLevel(xp);
  const pct = Math.min(100, ((xp - levelInfo.prev) / (levelInfo.next - levelInfo.prev)) * 100);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ব্যাজ ও লেভেল</div>
        <div className="section-badge">{earnedCount}/{BADGES.length}</div>
      </div>

      <div className="level-bar-wrap">
        <div className="level-info">
          <div className="level-label">লেভেল {levelInfo.level} — {levelInfo.name}</div>
          <div className="level-xp">{xp} XP</div>
        </div>
        <div className="level-track">
          <motion.div
            className="level-fill"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="badges-grid">
        {BADGES.map((b, i) => {
          const earned = b.threshold(stats);
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className={`badge-card ${earned ? 'earned' : 'locked'}`}
            >
              <span className="badge-emoji">{b.emoji}</span>
              <div className="badge-name">{b.name}</div>
              <div className="badge-desc">{b.desc}</div>
              {earned && <div style={{ fontSize: 10, color: 'var(--green)', fontWeight: 700, marginTop: 4 }}>✓ অর্জিত</div>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
