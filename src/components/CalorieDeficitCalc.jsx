import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import useLocalStorage from '../hooks/useLocalStorage';

export default function CalorieDeficitCalc() {
  const [profile] = useLocalStorage('fatburn_profile', { currentWeight: '', goalWeight: '', age: '', gender: 'male', heightCm: '', activity: 'sedentary' });
  const [deficit, setDeficit] = useState(500);

  const w = parseFloat(profile.currentWeight) || 70;
  const gw = parseFloat(profile.goalWeight) || 65;
  const h = parseFloat(profile.heightCm) || 170;
  const a = parseFloat(profile.age) || 25;

  // TDEE calc
  let bmr = profile.gender === 'male' ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
  const multipliers = { sedentary: 1.2, lightActive: 1.375, moderateActive: 1.55, veryActive: 1.725 };
  const tdee = Math.round(bmr * (multipliers[profile.activity] || 1.2));
  const targetCal = tdee - deficit;

  // Weight loss projection
  const kgToLose = Math.max(0, w - gw);
  const weeklyLoss = (deficit * 7) / 7700; // 7700 cal = 1 kg fat
  const weeksNeeded = weeklyLoss > 0 ? Math.ceil(kgToLose / weeklyLoss) : 0;

  const projectionData = [];
  let currentW = w;
  for (let i = 0; i <= Math.min(weeksNeeded, 24); i++) {
    projectionData.push({ name: `${i}w`, weight: parseFloat(currentW.toFixed(1)) });
    currentW = Math.max(gw, currentW - weeklyLoss);
  }

  const DEFICITS = [300, 400, 500, 600, 750];

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ক্যালোরি ডেফিসিট</div>
      </div>

      {/* TDEE Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 12 }}>
          <div style={{ fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase' }}>TDEE</div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: 'var(--ink)' }}>{tdee}</div>
          <div style={{ fontSize: 9, color: 'var(--ink4)' }}>kcal/day</div>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 12 }}>
          <div style={{ fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase' }}>টার্গেট</div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: 'var(--green)' }}>{targetCal}</div>
          <div style={{ fontSize: 9, color: 'var(--ink4)' }}>kcal/day</div>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: 0, padding: 12 }}>
          <div style={{ fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase' }}>সাপ্তাহিক</div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: 'var(--brand)' }}>{weeklyLoss.toFixed(2)}</div>
          <div style={{ fontSize: 9, color: 'var(--ink4)' }}>kg/week</div>
        </div>
      </div>

      {/* Deficit Selector */}
      <div className="glass-card">
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 10 }}>ডেফিসিট পরিমাণ নির্বাচন</div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
          {DEFICITS.map(d => (
            <motion.button key={d} whileTap={{ scale: 0.9 }} onClick={() => setDeficit(d)}
              style={{
                flex: 1, padding: '8px 4px', borderRadius: 12, textAlign: 'center', cursor: 'pointer',
                border: deficit === d ? '2px solid var(--brand)' : '1px solid var(--border2)',
                background: deficit === d ? 'var(--brand-glow)' : 'var(--card)',
                fontSize: 13, fontWeight: deficit === d ? 700 : 500,
                color: deficit === d ? 'var(--brand)' : 'var(--ink3)',
                fontFamily: "'Plus Jakarta Sans'",
              }}>
              {d}
            </motion.button>
          ))}
        </div>

        {/* Result */}
        <div style={{
          padding: 16, borderRadius: 14, textAlign: 'center',
          background: 'var(--topbar-bg)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>প্রতিদিন {deficit} kcal কম খেলে</div>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: 'var(--brand2)', letterSpacing: 1, margin: '6px 0' }}>
            {weeksNeeded > 0 ? `${weeksNeeded} সপ্তাহে ${kgToLose.toFixed(1)} কেজি কমবে` : 'টার্গেট পূরণ হয়েছে!'}
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
            সাপ্তাহিক হার: {weeklyLoss.toFixed(2)} কেজি/সপ্তাহ
          </div>
        </div>
      </div>

      {/* Projection Chart */}
      {projectionData.length > 1 && (
        <div className="glass-card">
          <div className="track-title">ওজন প্রজেকশন</div>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E8380D" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#E8380D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fontSize: 10, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                {gw > 0 && <ReferenceLine y={gw} stroke="var(--green)" strokeDasharray="6 3" label={{ value: 'Goal', fontSize: 9, fill: 'var(--green)' }} />}
                <Area type="monotone" dataKey="weight" stroke="#E8380D" strokeWidth={2.5} fill="url(#projGrad)"
                  dot={{ r: 3, fill: '#E8380D', stroke: '#FFF', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="glass-card" style={{ background: 'var(--amber-bg)', border: '1px solid rgba(184,109,0,0.2)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--amber)', marginBottom: 6 }}>💡 গুরুত্বপূর্ণ টিপস</div>
        <ul style={{ paddingLeft: 16, fontSize: 12, color: 'var(--ink2)', lineHeight: 1.8 }}>
          <li>সপ্তাহে ০.৫-১ কেজির বেশি কমানোর চেষ্টা করবেন না</li>
          <li>প্রোটিন (১.৬-২ গ্রাম/কেজি) বাড়ান যাতে পেশী না কমে</li>
          <li>প্রতিদিন ১,২০০ kcal-এর নিচে যাবেন না</li>
        </ul>
      </div>
    </div>
  );
}
