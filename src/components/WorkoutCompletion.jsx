import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import { WORKOUT } from '../data';
import { playClick, playSuccess } from '../utils/sounds';

export default function WorkoutCompletion() {
  const [completions, setCompletions] = useLocalStorage('fatburn_workout_done', {});
  const today = new Date().toISOString().split('T')[0];
  const dayIdx = new Date().getDay();
  const todayWorkout = WORKOUT[dayIdx] || WORKOUT[0];
  const exercises = todayWorkout.exs || [];

  const toggleExercise = (exIdx) => {
    playClick();
    setCompletions(prev => {
      const dayDone = prev[today] || [];
      const updated = dayDone.includes(exIdx) ? dayDone.filter(i => i !== exIdx) : [...dayDone, exIdx];
      if (updated.length === exercises.length) playSuccess();
      return { ...prev, [today]: updated };
    });
  };

  const doneToday = completions[today] || [];
  const totalEx = exercises.length;
  const pct = totalEx > 0 ? Math.round((doneToday.length / totalEx) * 100) : 0;

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ওয়ার্কআউট সম্পন্ন</div>
        <div className="section-badge">{pct}%</div>
      </div>

      <div className="glass-card" style={{ textAlign: 'center', padding: 20 }}>
        <div style={{ fontSize: 11, color: 'var(--ink3)', textTransform: 'uppercase' }}>আজ — {todayWorkout.t}</div>
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 52, letterSpacing: 2, margin: '4px 0', color: pct === 100 ? 'var(--green)' : 'var(--brand)' }}>{pct}%</div>
        <div style={{ fontSize: 12, color: 'var(--ink4)' }}>{doneToday.length}/{totalEx} সম্পন্ন</div>
        <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden', marginTop: 10 }}>
          <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }}
            style={{ height: '100%', borderRadius: 3, background: pct === 100 ? 'var(--green)' : 'linear-gradient(90deg, var(--brand), var(--brand2))' }} />
        </div>
      </div>

      {todayWorkout.type === 'r' ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 30 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>😴</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>আজ বিশ্রামের দিন!</div>
          <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4 }}>হালকা হাঁটা বা স্ট্রেচিং করুন</div>
        </div>
      ) : (
        exercises.map((ex, i) => {
          const isDone = doneToday.includes(i);
          const exName = ex[0];
          const exSets = ex[1];
          return (
            <motion.div key={i} whileTap={{ scale: 0.98 }} onClick={() => toggleExercise(i)}
              style={{
                background: isDone ? 'var(--green-bg)' : 'var(--card)',
                border: `1px solid ${isDone ? 'var(--green)' : 'var(--border)'}`,
                borderRadius: 14, padding: '12px 16px', marginBottom: 8,
                display: 'flex', alignItems: 'center', gap: 12,
                cursor: 'pointer', transition: 'all 0.25s', boxShadow: 'var(--shadow-sm)',
              }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                border: isDone ? 'none' : '1.5px solid var(--border2)',
                background: isDone ? 'var(--green)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {isDone && <CheckCircle size={16} color="#FFF" />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', textDecoration: isDone ? 'line-through' : 'none', opacity: isDone ? 0.7 : 1 }}>
                  {exName}
                </div>
                {exSets && <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{exSets}</div>}
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  );
}
