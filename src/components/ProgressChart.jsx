import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function ProgressChart({ history }) {
  const [chartType, setChartType] = useState('rules');

  // Generate last 7 days labels
  const DAYS_BN = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র'];
  
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const dayEntry = history[key] || {};
    data.push({
      name: DAYS_BN[d.getDay()],
      rules: dayEntry.rules || 0,
      water: dayEntry.water || 0,
    });
  }

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">৭ দিনের প্রগ্রেস</div>
      </div>

      <div className="glass-card">
        <div className="chart-tabs">
          <button className={`chart-tab ${chartType === 'rules' ? 'on' : ''}`} onClick={() => setChartType('rules')}>
            নিয়ম সম্পন্ন
          </button>
          <button className={`chart-tab ${chartType === 'water' ? 'on' : ''}`} onClick={() => setChartType('water')}>
            পানি পান
          </button>
        </div>

        <div style={{ width: '100%', height: 220 }}>
          {chartType === 'rules' ? (
            <ResponsiveContainer>
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="rulesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E8380D" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#E8380D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 14]} tick={{ fontSize: 11, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }}
                  formatter={(v) => [`${v}টি নিয়ম`, '']}
                />
                <Area type="monotone" dataKey="rules" stroke="#E8380D" strokeWidth={2.5} fill="url(#rulesGrad)" dot={{ r: 4, fill: '#E8380D', stroke: '#FFF', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1252A3" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#5DADE2" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink3)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 16]} tick={{ fontSize: 11, fill: 'var(--ink4)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }}
                  formatter={(v) => [`${v} গ্লাস`, '']}
                />
                <Bar dataKey="water" fill="url(#waterGrad)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
