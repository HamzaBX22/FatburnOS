import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Plus, TrendingDown, TrendingUp } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { playClick } from '../utils/sounds';

export default function WeightTracker({ weightLog, setWeightLog, goalWeight }) {
  const { t } = useLang();
  const [inputWeight, setInputWeight] = useState('');

  const addEntry = () => {
    const w = parseFloat(inputWeight);
    if (!w || w < 20 || w > 300) return;
    playClick();
    const today = new Date().toISOString().split('T')[0];
    setWeightLog(prev => {
      const filtered = prev.filter(e => e.date !== today);
      return [...filtered, { date: today, weight: w }].sort((a, b) => a.date.localeCompare(b.date));
    });
    setInputWeight('');
  };

  const chartData = weightLog.slice(-30).map(e => ({
    name: e.date.slice(5), // MM-DD
    weight: e.weight,
  }));

  const latest = weightLog.length > 0 ? weightLog[weightLog.length - 1].weight : null;
  const first = weightLog.length > 1 ? weightLog[0].weight : null;
  const diff = first && latest ? (latest - first).toFixed(1) : null;
  const gw = parseFloat(goalWeight);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">{t('weightTitle')}</div>
      </div>

      {/* Summary Cards */}
      {latest && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {t('currentWeight').split(' ')[0]}
            </div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: 'var(--ink)', letterSpacing: 1 }}>
              {latest}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink4)' }}>{t('kg')}</div>
          </div>
          <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              পরিবর্তন
            </div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, letterSpacing: 1,
              color: diff < 0 ? 'var(--green)' : diff > 0 ? 'var(--red)' : 'var(--ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
            }}>
              {diff < 0 ? <TrendingDown size={20} /> : diff > 0 ? <TrendingUp size={20} /> : null}
              {diff > 0 ? '+' : ''}{diff || '—'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink4)' }}>{t('kg')}</div>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="glass-card">
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 10 }}>{t('addWeight')}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="number"
            value={inputWeight}
            onChange={e => setInputWeight(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addEntry()}
            placeholder="70.5"
            style={{
              flex: 1, padding: '10px 14px', borderRadius: 12,
              border: '1px solid var(--border2)', background: 'var(--card)',
              color: 'var(--ink)', fontSize: 16, fontWeight: 600,
              fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none',
            }}
          />
          <motion.button whileTap={{ scale: 0.9 }} onClick={addEntry}
            style={{
              padding: '10px 18px', borderRadius: 12, border: 'none',
              background: 'var(--brand)', color: '#FFF', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
            <Plus size={16} /> {t('addBtn')}
          </motion.button>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="glass-card">
          <div className="track-title">{t('weightHistory')}</div>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E8380D" />
                    <stop offset="100%" stopColor="#FF6B3D" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fontSize: 10, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                {gw > 0 && <ReferenceLine y={gw} stroke="var(--green)" strokeDasharray="6 3" label={{ value: 'Target', fontSize: 10, fill: 'var(--green)' }} />}
                <Line type="monotone" dataKey="weight" stroke="url(#weightLine)" strokeWidth={2.5}
                  dot={{ r: 4, fill: '#E8380D', stroke: '#FFF', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#FF6B3D' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Recent entries */}
      {weightLog.length > 0 && (
        <div className="glass-card">
          <div className="track-title" style={{ marginBottom: 8 }}>সাম্প্রতিক</div>
          {weightLog.slice(-7).reverse().map((e, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '8px 0', borderBottom: i < Math.min(6, weightLog.length - 1) ? '1px solid var(--border)' : 'none',
            }}>
              <span style={{ fontSize: 13, color: 'var(--ink2)' }}>{e.date}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{e.weight} {t('kg')}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
