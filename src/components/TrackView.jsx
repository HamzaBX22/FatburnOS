import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

export default function TrackView({ waterCount, setWaterCount, waterGoal, setWaterGoal }) {
  const toggleWater = (i) => {
    setWaterCount(prev => (i < prev ? i : i + 1));
  };

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">দৈনিক ট্র্যাকার</div>
      </div>

      {/* Water Tracker */}
      <div className="track-section">
        <div className="track-title">পানি ট্র্যাকার</div>
        <div className="water-grid">
          {Array.from({ length: waterGoal }).map((_, i) => (
            <motion.button
              whileTap={{ scale: 0.85 }}
              key={i}
              className={`w-btn ${i < waterCount ? 'full' : ''}`}
              onClick={() => toggleWater(i)}
            >
              💧
            </motion.button>
          ))}
        </div>
        <div className="water-status">
          {waterCount} / {waterGoal} গ্লাস পান করা হয়েছে
        </div>
        <div className="water-goal-edit">
          <span className="water-goal-label">লক্ষ্যমাত্রা:</span>
          <button className="water-goal-btn" onClick={() => setWaterGoal(prev => Math.max(4, prev - 1))}>
            <Minus size={14} />
          </button>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', minWidth: 20, textAlign: 'center' }}>
            {waterGoal}
          </span>
          <button className="water-goal-btn" onClick={() => setWaterGoal(prev => Math.min(20, prev + 1))}>
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="track-section">
        <div className="track-title">আজকের লক্ষ্যমাত্রা</div>
        <ProgressBar label="প্রোটিন" val="৯৬ / ১৬০ গ্রাম" pct={60} color="var(--brand)" />
        <ProgressBar label="পদক্ষেপ" val="৬,২০০ / ১০,০০০" pct={62} color="var(--green)" />
        <ProgressBar label="ক্যালোরি" val="১,৪৮০ / ১,৮০০" pct={82} color="var(--amber)" />
        <ProgressBar label="ঘুম" val="৭.৫ ঘণ্টা" pct={94} color="var(--blue)" last />
      </div>

      {/* Fasting */}
      <div className="track-section">
        <div className="track-title">ফাস্টিং উইন্ডো</div>
        <div className="fasting-box">
          রাতের খাবার শেষ: <strong>রাত ৯টা</strong><br />
          সকালের খাবার: <strong>সকাল ৯টা</strong><br />
          <span className="f-ok">✓ ১২ ঘণ্টা ফাস্টিং সম্পন্ন — দারুণ!</span>
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ label, val, pct, color, last }) {
  return (
    <div className="bar-item" style={last ? { marginBottom: 0 } : undefined}>
      <div className="bar-row">
        <span className="bar-lbl">{label}</span>
        <span className="bar-val">{val}</span>
      </div>
      <div className="bar-track">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="bar-fill"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}
