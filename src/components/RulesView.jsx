import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RULES } from '../data';

export default function RulesView({ doneRules, toggleRule }) {
  const prevCount = useRef(doneRules.length);

  useEffect(() => {
    const newCount = doneRules.length;
    // Fire confetti when all 14 rules are completed
    if (newCount === RULES.length && prevCount.current < RULES.length) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#E8380D', '#FF6B3D', '#0F7A45', '#1252A3', '#FFD700'],
      });
    }
    // Small burst when a new rule is checked
    if (newCount > prevCount.current && newCount < RULES.length) {
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#0F7A45', '#2ECC71'],
        scalar: 0.8,
      });
    }
    prevCount.current = newCount;
  }, [doneRules]);

  const doneCount = doneRules.length;
  const pct = Math.round((doneCount / RULES.length) * 100);
  const C = 188.5;
  const strokeOffset = C - (C * pct) / 100;

  return (
    <div className="page">
      <div className="hero-card">
        <div className="hero-left">
          <h2>আজকের<br />লক্ষ্য</h2>
          <p>প্রতিটি নিয়ম মানলে<br />শরীর Fat Burn মোডে থাকবে</p>
          <div className="hero-count">{doneCount} / ১৪ সম্পন্ন</div>
        </div>
        <div className="ring-wrap">
          <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
            <circle
              cx="36" cy="36" r="30"
              fill="none" stroke="var(--brand)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray={C}
              style={{ strokeDashoffset: strokeOffset, transition: 'stroke-dashoffset 0.6s ease' }}
            />
          </svg>
          <div className="ring-text">{pct}%</div>
        </div>
      </div>

      <div className="section-header">
        <div className="section-title">Fat Burn নিয়ম</div>
        <div className="section-badge">১৪টি</div>
      </div>

      <div>
        {RULES.map((r, i) => {
          const isDone = doneRules.includes(i);
          return (
            <motion.div
              key={i}
              whileTap={{ scale: 0.97 }}
              className={`rule-item ${isDone ? 'done' : ''}`}
              onClick={() => toggleRule(i)}
            >
              <div className="rule-num">{i + 1}</div>
              <div className="rule-body">
                <div className="rule-name">{r.t}</div>
                <div className="rule-fix"><b>সমাধান:</b> {r.f}</div>
              </div>
              <div className="check-circle">
                <Check size={14} strokeWidth={3} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
