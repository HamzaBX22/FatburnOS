import React, { useState } from 'react';
import { motion } from 'framer-motion';
import useLocalStorage from '../hooks/useLocalStorage';
import { playClick } from '../utils/sounds';

const MOODS = [
  { emoji: '😫', label: 'খুব খারাপ', color: '#E74C3C', value: 1 },
  { emoji: '😟', label: 'খারাপ', color: '#E67E22', value: 2 },
  { emoji: '😐', label: 'মোটামুটি', color: '#F39C12', value: 3 },
  { emoji: '😊', label: 'ভালো', color: '#2ECC71', value: 4 },
  { emoji: '🔥', label: 'দারুণ', color: '#3498DB', value: 5 },
];

const ENERGY = [
  { emoji: '🪫', label: 'নিম্ন', color: '#E74C3C', value: 1 },
  { emoji: '🔋', label: 'মাঝারি', color: '#F39C12', value: 3 },
  { emoji: '⚡', label: 'উচ্চ', color: '#2ECC71', value: 5 },
];

export default function MoodJournal() {
  const [journal, setJournal] = useLocalStorage('fatburn_mood_journal', []);
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [note, setNote] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const todayEntry = journal.find(e => e.date === today);

  const saveEntry = () => {
    playClick();
    const entry = { date: today, mood, energy, note: note.trim() };
    setJournal(prev => {
      const filtered = prev.filter(e => e.date !== today);
      return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
    });
  };

  // Stats
  const last7 = journal.slice(-7);
  const avgMood = last7.length > 0 ? (last7.reduce((s, e) => s + e.mood, 0) / last7.length).toFixed(1) : null;
  const avgEnergy = last7.length > 0 ? (last7.reduce((s, e) => s + e.energy, 0) / last7.length).toFixed(1) : null;

  // Mood history as emoji timeline
  const timeline = journal.slice(-14);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">মুড ও এনার্জি</div>
        <div className="section-badge">{journal.length} দিন</div>
      </div>

      {/* Stats */}
      {avgMood && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 14 }}>
            <div style={{ fontSize: 10, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.5 }}>গড় মুড</div>
            <div style={{ fontSize: 36, marginTop: 4 }}>{MOODS[Math.round(avgMood) - 1]?.emoji}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: MOODS[Math.round(avgMood) - 1]?.color }}>{avgMood}/5</div>
          </div>
          <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 14 }}>
            <div style={{ fontSize: 10, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.5 }}>গড় এনার্জি</div>
            <div style={{ fontSize: 36, marginTop: 4 }}>{parseFloat(avgEnergy) >= 4 ? '⚡' : parseFloat(avgEnergy) >= 2 ? '🔋' : '🪫'}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: parseFloat(avgEnergy) >= 4 ? '#2ECC71' : '#F39C12' }}>{avgEnergy}/5</div>
          </div>
        </div>
      )}

      {/* Today's Entry */}
      <div className="glass-card">
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 }}>
          {todayEntry ? '✓ আজকের এন্ট্রি সেভ হয়েছে' : 'আজ আপনি কেমন আছেন?'}
        </div>

        {/* Mood Selector */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginBottom: 8, letterSpacing: 0.5 }}>মুড</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {MOODS.map(m => (
              <motion.button key={m.value} whileTap={{ scale: 0.9 }} onClick={() => setMood(m.value)}
                style={{
                  flex: 1, padding: '10px 4px', borderRadius: 12, textAlign: 'center', cursor: 'pointer',
                  border: mood === m.value ? `2px solid ${m.color}` : '1px solid var(--border2)',
                  background: mood === m.value ? `${m.color}18` : 'var(--card)',
                }}>
                <div style={{ fontSize: 22 }}>{m.emoji}</div>
                <div style={{ fontSize: 8, fontWeight: 600, marginTop: 2, color: mood === m.value ? m.color : 'var(--ink4)' }}>{m.label}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Energy Selector */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginBottom: 8, letterSpacing: 0.5 }}>এনার্জি লেভেল</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {ENERGY.map(e => (
              <motion.button key={e.value} whileTap={{ scale: 0.9 }} onClick={() => setEnergy(e.value)}
                style={{
                  flex: 1, padding: '12px 8px', borderRadius: 12, textAlign: 'center', cursor: 'pointer',
                  border: energy === e.value ? `2px solid ${e.color}` : '1px solid var(--border2)',
                  background: energy === e.value ? `${e.color}18` : 'var(--card)',
                }}>
                <div style={{ fontSize: 24 }}>{e.emoji}</div>
                <div style={{ fontSize: 10, fontWeight: 600, marginTop: 2, color: energy === e.value ? e.color : 'var(--ink4)' }}>{e.label}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Note */}
        <div style={{ marginBottom: 14 }}>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="আজকের অনুভূতি লিখুন (ঐচ্ছিক)..."
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 12, border: '1px solid var(--border2)',
              background: 'var(--card)', color: 'var(--ink)', fontSize: 13, fontFamily: "'Plus Jakarta Sans'",
              outline: 'none', resize: 'vertical', minHeight: 60,
            }} />
        </div>

        <motion.button whileTap={{ scale: 0.95 }} onClick={saveEntry}
          style={{
            width: '100%', padding: 12, borderRadius: 12, border: 'none',
            background: 'var(--brand)', color: '#FFF', fontSize: 14, fontWeight: 600,
            cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'",
          }}>
          {todayEntry ? 'আপডেট করুন' : 'সেভ করুন'}
        </motion.button>
      </div>

      {/* Timeline */}
      {timeline.length > 0 && (
        <div className="glass-card">
          <div className="track-title">সাম্প্রতিক মুড</div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {timeline.map((e, i) => (
              <div key={i} title={`${e.date}: ${MOODS[e.mood - 1]?.label}`}
                style={{
                  width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, background: `${MOODS[e.mood - 1]?.color}18`, border: `1px solid ${MOODS[e.mood - 1]?.color}30`,
                }}>
                {MOODS[e.mood - 1]?.emoji}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
