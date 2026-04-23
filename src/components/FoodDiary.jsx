import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Search, ChevronLeft, ChevronRight, Flame, Beef, Wheat, Droplet } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import useLocalStorage from '../hooks/useLocalStorage';
import { playClick, playSuccess } from '../utils/sounds';

const FOOD_DB = [
  { id: 1, name: 'ডিম (সিদ্ধ, ২টি)', nameEn: 'Boiled Eggs (2)', p: 12, cal: 140, c: 1, f: 10, emoji: '🥚' },
  { id: 2, name: 'ওটস (১ বাটি)', nameEn: 'Oats (1 bowl)', p: 5, cal: 150, c: 27, f: 3, emoji: '🌾' },
  { id: 3, name: 'গ্রীক দই (১ বাটি)', nameEn: 'Greek Yogurt', p: 15, cal: 100, c: 6, f: 0, emoji: '🥛' },
  { id: 4, name: 'পনির (১০০গ্রাম)', nameEn: 'Paneer (100g)', p: 18, cal: 265, c: 3, f: 21, emoji: '🧀' },
  { id: 5, name: 'আপেল (১টি)', nameEn: 'Apple (1)', p: 0, cal: 95, c: 25, f: 0, emoji: '🍎' },
  { id: 6, name: 'সিদ্ধ আলু (১০০গ্রাম)', nameEn: 'Boiled Potato', p: 2, cal: 77, c: 17, f: 0, emoji: '🥔' },
  { id: 7, name: 'ডাল (১ বাটি)', nameEn: 'Lentils (1 bowl)', p: 9, cal: 116, c: 20, f: 0, emoji: '🍲' },
  { id: 8, name: 'চিকেন ব্রেস্ট (১০০গ্রাম)', nameEn: 'Chicken Breast', p: 31, cal: 165, c: 0, f: 4, emoji: '🍗' },
  { id: 9, name: 'বাদাম (১০টি)', nameEn: 'Almonds (10)', p: 3, cal: 70, c: 2, f: 6, emoji: '🌰' },
  { id: 10, name: 'কলা (১টি)', nameEn: 'Banana (1)', p: 1, cal: 89, c: 23, f: 0, emoji: '🍌' },
  { id: 11, name: 'ব্রাউন রাইস (১ বাটি)', nameEn: 'Brown Rice', p: 5, cal: 216, c: 44, f: 2, emoji: '🍚' },
  { id: 12, name: 'সালমন (১০০গ্রাম)', nameEn: 'Salmon (100g)', p: 25, cal: 208, c: 0, f: 13, emoji: '🐟' },
  { id: 13, name: 'রুটি (২টি)', nameEn: 'Roti (2)', p: 6, cal: 140, c: 28, f: 2, emoji: '🫓' },
  { id: 14, name: 'মুরগির ডিম ভুজিয়া', nameEn: 'Egg Bhurji', p: 14, cal: 180, c: 3, f: 12, emoji: '🍳' },
  { id: 15, name: 'সবজি (১ বাটি)', nameEn: 'Vegetables', p: 3, cal: 45, c: 8, f: 1, emoji: '🥗' },
  { id: 16, name: 'হোয়ে প্রোটিন (১ স্কুপ)', nameEn: 'Whey Protein', p: 24, cal: 120, c: 3, f: 1, emoji: '🥤' },
  { id: 17, name: 'দুধ (১ গ্লাস)', nameEn: 'Milk (1 glass)', p: 8, cal: 150, c: 12, f: 8, emoji: '🥛' },
  { id: 18, name: 'পিনাট বাটার (১ চামচ)', nameEn: 'Peanut Butter', p: 4, cal: 94, c: 3, f: 8, emoji: '🥜' },
];

const MEAL_SLOTS = [
  { key: 'breakfast', label: 'সকালের নাস্তা', labelEn: 'Breakfast', emoji: '🌅', color: '#F39C12' },
  { key: 'lunch', label: 'দুপুরের খাবার', labelEn: 'Lunch', emoji: '☀️', color: '#E8380D' },
  { key: 'preworkout', label: 'প্রি-ওয়ার্কআউট', labelEn: 'Pre-Workout', emoji: '⚡', color: '#3498DB' },
  { key: 'postworkout', label: 'পোস্ট-ওয়ার্কআউট', labelEn: 'Post-Workout', emoji: '💪', color: '#2ECC71' },
  { key: 'dinner', label: 'রাতের খাবার', labelEn: 'Dinner', emoji: '🌙', color: '#9B59B6' },
  { key: 'snack', label: 'স্ন্যাক', labelEn: 'Snack', emoji: '🍪', color: '#1ABC9C' },
];

const PIE_COLORS = ['#E8380D', '#3498DB', '#F39C12'];

export default function FoodDiary() {
  const [foodLog, setFoodLog] = useLocalStorage('fatburn_food_log', {});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeSlot, setActiveSlot] = useState(null);
  const [search, setSearch] = useState('');

  const todayLog = foodLog[selectedDate] || {};

  const addFood = (slot, food) => {
    playClick();
    setFoodLog(prev => {
      const dayLog = prev[selectedDate] || {};
      const slotFoods = dayLog[slot] || [];
      return { ...prev, [selectedDate]: { ...dayLog, [slot]: [...slotFoods, { ...food, qty: 1 }] } };
    });
  };

  const removeFood = (slot, idx) => {
    setFoodLog(prev => {
      const dayLog = { ...prev[selectedDate] };
      dayLog[slot] = dayLog[slot].filter((_, i) => i !== idx);
      return { ...prev, [selectedDate]: dayLog };
    });
  };

  const updateQty = (slot, idx, qty) => {
    setFoodLog(prev => {
      const dayLog = { ...prev[selectedDate] };
      dayLog[slot] = dayLog[slot].map((f, i) => i === idx ? { ...f, qty: Math.max(0.5, qty) } : f);
      return { ...prev, [selectedDate]: dayLog };
    });
  };

  // Totals
  const allFoods = MEAL_SLOTS.flatMap(s => (todayLog[s.key] || []).map(f => ({ ...f })));
  const totCal = allFoods.reduce((s, f) => s + f.cal * f.qty, 0);
  const totP = allFoods.reduce((s, f) => s + f.p * f.qty, 0);
  const totC = allFoods.reduce((s, f) => s + f.c * f.qty, 0);
  const totF = allFoods.reduce((s, f) => s + f.f * f.qty, 0);

  const pieData = [
    { name: 'প্রোটিন', value: Math.round(totP * 4) },
    { name: 'কার্ব', value: Math.round(totC * 4) },
    { name: 'ফ্যাট', value: Math.round(totF * 9) },
  ].filter(d => d.value > 0);

  const changeDate = (offset) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const filtered = FOOD_DB.filter(f => f.name.includes(search) || f.nameEn.toLowerCase().includes(search.toLowerCase()));

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">খাবার ডায়েরি</div>
        <div className="section-badge"><Flame size={12} /> {Math.round(totCal)} kcal</div>
      </div>

      {/* Date Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 14 }}>
        <button onClick={() => changeDate(-1)} className="water-goal-btn"><ChevronLeft size={16} /></button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: isToday ? 'var(--brand)' : 'var(--ink)' }}>
            {isToday ? 'আজ' : selectedDate}
          </div>
        </div>
        <button onClick={() => changeDate(1)} className="water-goal-btn"><ChevronRight size={16} /></button>
      </div>

      {/* Macro Summary Ring */}
      {totCal > 0 && (
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16 }}>
          <div style={{ width: 80, height: 80, flexShrink: 0 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData.length > 0 ? pieData : [{ name: '', value: 1 }]} dataKey="value" cx="50%" cy="50%" innerRadius={24} outerRadius={36} paddingAngle={3}>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { label: 'ক্যালোরি', val: `${Math.round(totCal)}`, unit: 'kcal', icon: Flame, color: 'var(--brand)' },
              { label: 'প্রোটিন', val: totP.toFixed(0), unit: 'g', icon: Beef, color: '#E8380D' },
              { label: 'কার্ব', val: totC.toFixed(0), unit: 'g', icon: Wheat, color: '#3498DB' },
              { label: 'ফ্যাট', val: totF.toFixed(0), unit: 'g', icon: Droplet, color: '#F39C12' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <m.icon size={14} color={m.color} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{m.val}<span style={{ fontSize: 10, fontWeight: 400, color: 'var(--ink3)' }}>{m.unit}</span></div>
                  <div style={{ fontSize: 9, color: 'var(--ink4)' }}>{m.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Meal Slots */}
      {MEAL_SLOTS.map(slot => {
        const foods = todayLog[slot.key] || [];
        const slotCal = foods.reduce((s, f) => s + f.cal * f.qty, 0);
        return (
          <div key={slot.key} className="glass-card" style={{ padding: 14, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: foods.length > 0 ? 10 : 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: `${slot.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
                }}>{slot.emoji}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{slot.label}</div>
                  {slotCal > 0 && <div style={{ fontSize: 10, color: 'var(--ink3)' }}>{Math.round(slotCal)} kcal</div>}
                </div>
              </div>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => setActiveSlot(activeSlot === slot.key ? null : slot.key)}
                style={{
                  width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border2)',
                  background: activeSlot === slot.key ? 'var(--brand)' : 'var(--card)', color: activeSlot === slot.key ? '#FFF' : 'var(--ink3)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                <Plus size={14} />
              </motion.button>
            </div>

            {/* Food items in this slot */}
            {foods.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0',
                  borderTop: i === 0 ? '1px solid var(--border)' : 'none',
                }}>
                <span style={{ fontSize: 16 }}>{f.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>{f.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink4)' }}>P:{(f.p * f.qty).toFixed(0)}g C:{(f.c * f.qty).toFixed(0)}g F:{(f.f * f.qty).toFixed(0)}g</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="number" min="0.5" step="0.5" value={f.qty}
                    onChange={e => updateQty(slot.key, i, parseFloat(e.target.value) || 0.5)}
                    style={{
                      width: 38, padding: '3px 4px', borderRadius: 6, border: '1px solid var(--border2)',
                      background: 'var(--card)', color: 'var(--ink)', fontSize: 11, textAlign: 'center', outline: 'none',
                    }} />
                  <span style={{ fontSize: 10, color: 'var(--ink3)' }}>{Math.round(f.cal * f.qty)}</span>
                  <button onClick={() => removeFood(slot.key, i)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--red)', padding: 2 }}>
                    <X size={14} />
                  </button>
                </div>
              </motion.div>
            ))}

            {/* Food selector for this slot */}
            <AnimatePresence>
              {activeSlot === slot.key && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', marginTop: 8 }}>
                  <div style={{ position: 'relative', marginBottom: 8 }}>
                    <Search size={14} style={{ position: 'absolute', left: 10, top: 9, color: 'var(--ink4)' }} />
                    <input type="text" placeholder="খাবার খুঁজুন..." value={search} onChange={e => setSearch(e.target.value)}
                      style={{
                        width: '100%', padding: '8px 8px 8px 30px', borderRadius: 10, border: '1px solid var(--border2)',
                        background: 'var(--surface)', color: 'var(--ink)', fontSize: 12, outline: 'none', fontFamily: "'Plus Jakarta Sans'",
                      }} />
                  </div>
                  <div style={{ maxHeight: 180, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {filtered.map(food => (
                      <div key={food.id} onClick={() => { addFood(slot.key, food); setSearch(''); setActiveSlot(null); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px', borderRadius: 8,
                          cursor: 'pointer', transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--brand-glow)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <span style={{ fontSize: 16 }}>{food.emoji}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>{food.name}</div>
                          <div style={{ fontSize: 9, color: 'var(--ink4)' }}>{food.cal} kcal · P:{food.p}g C:{food.c}g F:{food.f}g</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}