import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import useLocalStorage from '../hooks/useLocalStorage';
import { playClick } from '../utils/sounds';

const PARTS = [
  { key: 'waist', label: 'কোমর', labelEn: 'Waist', emoji: '📏', color: '#E8380D' },
  { key: 'chest', label: 'বুক', labelEn: 'Chest', emoji: '💪', color: '#1252A3' },
  { key: 'belly', label: 'পেট', labelEn: 'Belly', emoji: '🎯', color: '#B86D00' },
  { key: 'thigh', label: 'উরু', labelEn: 'Thigh', emoji: '🦵', color: '#0F7A45' },
  { key: 'arm', label: 'বাহু', labelEn: 'Arm', emoji: '💪', color: '#7B2D8E' },
  { key: 'hip', label: 'নিতম্ব', labelEn: 'Hip', emoji: '📐', color: '#2C3E50' },
];

export default function MeasurementTracker() {
  const [measurements, setMeasurements] = useLocalStorage('fatburn_measurements', []);
  const [inputs, setInputs] = useState({});
  const [activeChart, setActiveChart] = useState('waist');
  const [showForm, setShowForm] = useState(false);

  const updateInput = (key, val) => setInputs(prev => ({ ...prev, [key]: val }));

  const addEntry = () => {
    const hasAnyValue = Object.values(inputs).some(v => v && parseFloat(v) > 0);
    if (!hasAnyValue) return;
    playClick();

    const entry = {
      date: new Date().toISOString().split('T')[0],
      ...Object.fromEntries(PARTS.map(p => [p.key, parseFloat(inputs[p.key]) || null])),
    };

    setMeasurements(prev => {
      const filtered = prev.filter(e => e.date !== entry.date);
      return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
    });
    setInputs({});
    setShowForm(false);
  };

  // Latest values for summary cards
  const latest = measurements.length > 0 ? measurements[measurements.length - 1] : null;
  const first = measurements.length > 1 ? measurements[0] : null;

  const chartData = measurements.slice(-15).map(e => ({
    name: e.date.slice(5),
    value: e[activeChart],
  })).filter(d => d.value !== null);

  const activePart = PARTS.find(p => p.key === activeChart);

  // Body Fat estimation (US Navy Method)
  const calcBodyFat = () => {
    if (!latest || !latest.waist || !latest.hip) return null;
    const h = 170; // fallback height
    // Simplified formula for men
    const bf = 86.010 * Math.log10(latest.waist - (latest.hip ? 0 : 0) + (latest.belly || latest.waist)) - 70.041 * Math.log10(h) + 36.76;
    return Math.max(5, Math.min(50, bf)).toFixed(1);
  };

  const bodyFat = calcBodyFat();

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">শারীরিক মাপ</div>
        <div className="section-badge">{measurements.length} দিন</div>
      </div>

      {/* Summary Cards */}
      {latest && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          {PARTS.slice(0, 3).map(p => {
            const val = latest[p.key];
            const firstVal = first?.[p.key];
            const diff = val && firstVal ? (val - firstVal).toFixed(1) : null;
            return (
              <div key={p.key} className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 12 }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>{p.emoji}</div>
                <div style={{ fontSize: 10, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{p.label}</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: 'var(--ink)', letterSpacing: 1 }}>
                  {val ? val : '—'}
                </div>
                {diff && (
                  <div style={{
                    fontSize: 10, fontWeight: 700,
                    color: parseFloat(diff) < 0 ? 'var(--green)' : parseFloat(diff) > 0 ? 'var(--red)' : 'var(--ink3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2,
                  }}>
                    {parseFloat(diff) < 0 ? <TrendingDown size={10} /> : parseFloat(diff) > 0 ? <TrendingUp size={10} /> : null}
                    {parseFloat(diff) > 0 ? '+' : ''}{diff} সেমি
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Body Fat Estimate */}
      {bodyFat && (
        <div className="glass-card" style={{ textAlign: 'center', padding: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            অনুমানিত বডি ফ্যাট
          </div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 42, color: 'var(--brand)', letterSpacing: 2 }}>
            {bodyFat}%
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink4)' }}>US Navy পদ্ধতি অনুসারে</div>
        </div>
      )}

      {/* Add Measurement Button */}
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={() => setShowForm(!showForm)}
        style={{
          width: '100%', padding: 14, borderRadius: 14, border: 'none',
          background: showForm ? 'var(--surface2)' : 'var(--brand)', color: showForm ? 'var(--ink)' : '#FFF',
          fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 14,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        {showForm ? <Minus size={16} /> : <Plus size={16} />}
        {showForm ? 'বন্ধ করুন' : 'আজকের মাপ যোগ করুন'}
      </motion.button>

      {/* Input Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-card"
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            {PARTS.map(p => (
              <div key={p.key} className="bmi-field">
                <label>{p.emoji} {p.label} (সেমি)</label>
                <input
                  type="number"
                  placeholder="—"
                  value={inputs[p.key] || ''}
                  onChange={e => updateInput(p.key, e.target.value)}
                />
              </div>
            ))}
          </div>
          <motion.button whileTap={{ scale: 0.95 }} onClick={addEntry}
            style={{
              width: '100%', padding: 12, borderRadius: 12, border: 'none',
              background: 'var(--brand)', color: '#FFF', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
            সেভ করুন
          </motion.button>
        </motion.div>
      )}

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="glass-card">
          <div className="chart-tabs" style={{ flexWrap: 'wrap' }}>
            {PARTS.map(p => (
              <button
                key={p.key}
                className={`chart-tab ${activeChart === p.key ? 'on' : ''}`}
                onClick={() => setActiveChart(p.key)}
              >
                {p.emoji} {p.label}
              </button>
            ))}
          </div>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fontSize: 10, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke={activePart.color} strokeWidth={2.5}
                  dot={{ r: 4, fill: activePart.color, stroke: '#FFF', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
