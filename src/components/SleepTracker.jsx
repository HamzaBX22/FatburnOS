import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Minus, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import useLocalStorage from '../hooks/useLocalStorage';
import { playClick } from '../utils/sounds';

export default function SleepTracker() {
  const [sleepLog, setSleepLog] = useLocalStorage('fatburn_sleep_log', []);
  const [hours, setHours] = useState(7);
  const [minutes, setMinutes] = useState(30);
  const [quality, setQuality] = useState(3);

  const QLABELS = ['', '😫 খারাপ', '😟 মোটামুটি', '😐 ঠিকাছে', '😊 ভালো', '😴 দারুণ'];
  const QCOLORS = ['', '#E74C3C', '#E67E22', '#F39C12', '#2ECC71', '#3498DB'];

  const addEntry = () => {
    playClick();
    const entry = { date: new Date().toISOString().split('T')[0], hours: hours + minutes / 60, quality };
    setSleepLog(prev => {
      const filtered = prev.filter(e => e.date !== entry.date);
      return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
    });
  };

  const DAYS_BN = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র'];
  const chartData = sleepLog.slice(-7).map(e => ({
    name: DAYS_BN[new Date(e.date).getDay()],
    hours: parseFloat(e.hours.toFixed(1)),
  }));

  const avg = sleepLog.length > 0
    ? (sleepLog.slice(-7).reduce((s, e) => s + e.hours, 0) / Math.min(7, sleepLog.length)).toFixed(1)
    : null;

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ঘুমের ট্র্যাকার</div>
        <div className="section-badge"><Moon size={12} /> {sleepLog.length} দিন</div>
      </div>

      {avg && (
        <div className="glass-card" style={{ textAlign: 'center', padding: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--ink3)', textTransform: 'uppercase' }}>সাপ্তাহিক গড়</div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 42, color: 'var(--blue)', letterSpacing: 2 }}>{avg}</div>
          <div style={{ fontSize: 11, color: 'var(--ink4)' }}>ঘণ্টা / রাত</div>
        </div>
      )}

      <div className="glass-card">
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 }}>আজ কত ঘণ্টা ঘুমিয়েছেন?</div>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--ink3)', marginBottom: 6 }}>ঘণ্টা</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => setHours(h => Math.max(0, h - 1))} className="water-goal-btn"><Minus size={14} /></button>
              <span style={{ fontFamily: "'Bebas Neue'", fontSize: 36, color: 'var(--blue)', minWidth: 40, textAlign: 'center' }}>{hours}</span>
              <button onClick={() => setHours(h => Math.min(14, h + 1))} className="water-goal-btn"><Plus size={14} /></button>
            </div>
          </div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 24, color: 'var(--ink4)', paddingTop: 20 }}>:</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--ink3)', marginBottom: 6 }}>মিনিট</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => setMinutes(m => Math.max(0, m - 15))} className="water-goal-btn"><Minus size={14} /></button>
              <span style={{ fontFamily: "'Bebas Neue'", fontSize: 36, color: 'var(--blue)', minWidth: 40, textAlign: 'center' }}>{String(minutes).padStart(2, '0')}</span>
              <button onClick={() => setMinutes(m => Math.min(45, m + 15))} className="water-goal-btn"><Plus size={14} /></button>
            </div>
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginBottom: 8 }}>ঘুমের মান</div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            {[1, 2, 3, 4, 5].map(q => (
              <motion.button key={q} whileTap={{ scale: 0.9 }} onClick={() => setQuality(q)}
                style={{
                  flex: 1, padding: '8px 4px', borderRadius: 12,
                  border: quality === q ? `2px solid ${QCOLORS[q]}` : '1px solid var(--border2)',
                  background: quality === q ? `${QCOLORS[q]}18` : 'var(--card)', cursor: 'pointer', textAlign: 'center',
                }}>
                <div style={{ fontSize: 18 }}>{QLABELS[q].split(' ')[0]}</div>
                <div style={{ fontSize: 8, color: quality === q ? QCOLORS[q] : 'var(--ink4)', fontWeight: 600, marginTop: 2 }}>{QLABELS[q].split(' ')[1]}</div>
              </motion.button>
            ))}
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.95 }} onClick={addEntry}
          style={{ width: '100%', padding: 12, borderRadius: 12, border: 'none', background: 'var(--blue)', color: '#FFF', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'" }}>
          সেভ করুন
        </motion.button>
      </div>

      {chartData.length > 1 && (
        <div className="glass-card">
          <div className="track-title">সাপ্তাহিক ঘুমের চার্ট</div>
          <div style={{ width: '100%', height: 180 }}>
            <ResponsiveContainer>
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs><linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3498DB" stopOpacity={0.9} /><stop offset="100%" stopColor="#2C3E50" stopOpacity={0.6} />
                </linearGradient></defs>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 12]} tick={{ fontSize: 10, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} formatter={(v) => [`${v} ঘণ্টা`, '']} />
                <ReferenceLine y={7.5} stroke="var(--green)" strokeDasharray="6 3" />
                <Bar dataKey="hours" fill="url(#sleepGrad)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
