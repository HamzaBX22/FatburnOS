import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Save, Play, Edit3, Trash2, Dumbbell, Zap, Clock, ChevronDown } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import { playClick, playSuccess } from '../utils/sounds';

const EX_DB = [
  { id: 1, name: 'বেঞ্চ প্রেস', nameEn: 'Bench Press', muscle: 'চেস্ট', emoji: '🏋️', type: 'strength' },
  { id: 2, name: 'স্কোয়াট', nameEn: 'Squat', muscle: 'লেগস', emoji: '🦵', type: 'strength' },
  { id: 3, name: 'ডেডলিফট', nameEn: 'Deadlift', muscle: 'ব্যাক', emoji: '🏋️‍♂️', type: 'strength' },
  { id: 4, name: 'শোল্ডার প্রেস', nameEn: 'Shoulder Press', muscle: 'শোল্ডার', emoji: '💪', type: 'strength' },
  { id: 5, name: 'পুল-আপ', nameEn: 'Pull-Up', muscle: 'ব্যাক', emoji: '🧗', type: 'strength' },
  { id: 6, name: 'বাইসেপ কার্ল', nameEn: 'Bicep Curl', muscle: 'বাইসেপ', emoji: '💪', type: 'strength' },
  { id: 7, name: 'ট্রাইসেপ ডিপস', nameEn: 'Tricep Dips', muscle: 'ট্রাইসেপ', emoji: '🤸', type: 'strength' },
  { id: 8, name: 'প্ল্যাঙ্ক', nameEn: 'Plank', muscle: 'কোর', emoji: '🧘', type: 'strength' },
  { id: 9, name: 'লানজ', nameEn: 'Lunge', muscle: 'লেগস', emoji: '🦿', type: 'strength' },
  { id: 10, name: 'রানিং', nameEn: 'Running', muscle: 'কার্ডিও', emoji: '🏃', type: 'cardio' },
  { id: 11, name: 'সাইক্লিং', nameEn: 'Cycling', muscle: 'কার্ডিও', emoji: '🚴', type: 'cardio' },
  { id: 12, name: 'জাম্পিং জ্যাক', nameEn: 'Jumping Jacks', muscle: 'কার্ডিও', emoji: '🤸‍♂️', type: 'cardio' },
  { id: 13, name: 'বার্পি', nameEn: 'Burpee', muscle: 'ফুল বডি', emoji: '🔥', type: 'strength' },
  { id: 14, name: 'মাউন্টেন ক্লাইম্বার', nameEn: 'Mountain Climber', muscle: 'কোর', emoji: '⛰️', type: 'cardio' },
  { id: 15, name: 'লেগ প্রেস', nameEn: 'Leg Press', muscle: 'লেগস', emoji: '🦵', type: 'strength' },
  { id: 16, name: 'ল্যাটেরাল রেইজ', nameEn: 'Lateral Raise', muscle: 'শোল্ডার', emoji: '🏋️', type: 'strength' },
];

const MUSCLE_FILTERS = ['সব', 'চেস্ট', 'ব্যাক', 'লেগস', 'শোল্ডার', 'বাইসেপ', 'ট্রাইসেপ', 'কোর', 'কার্ডিও', 'ফুল বডি'];

export default function CustomWorkoutBuilder() {
  const [workouts, setWorkouts] = useLocalStorage('fatburn_custom_workouts', []);
  const [showBuilder, setShowBuilder] = useState(false);
  const [editId, setEditId] = useState(null);
  const [woName, setWoName] = useState('');
  const [selected, setSelected] = useState([]);
  const [muscleFilter, setMuscleFilter] = useState('সব');
  const [expandedWo, setExpandedWo] = useState(null);

  const addEx = (ex) => {
    playClick();
    if (!selected.find(s => s.id === ex.id)) {
      setSelected(prev => [...prev, { ...ex, sets: 3, reps: 10 }]);
    }
  };

  const removeEx = (id) => setSelected(prev => prev.filter(e => e.id !== id));

  const updateEx = (id, field, val) => {
    setSelected(prev => prev.map(e => e.id === id ? { ...e, [field]: parseInt(val) || 1 } : e));
  };

  const saveWorkout = () => {
    if (!woName.trim() || selected.length === 0) return;
    playSuccess();
    const wo = { id: editId || Date.now(), name: woName, exercises: selected, createdAt: new Date().toISOString() };
    if (editId) {
      setWorkouts(prev => prev.map(w => w.id === editId ? wo : w));
    } else {
      setWorkouts(prev => [...prev, wo]);
    }
    resetBuilder();
  };

  const resetBuilder = () => { setWoName(''); setSelected([]); setShowBuilder(false); setEditId(null); };

  const startEdit = (wo) => {
    setWoName(wo.name); setSelected(wo.exercises); setEditId(wo.id); setShowBuilder(true);
  };

  const deleteWo = (id) => setWorkouts(prev => prev.filter(w => w.id !== id));

  const filteredEx = muscleFilter === 'সব' ? EX_DB : EX_DB.filter(e => e.muscle === muscleFilter);
  const totalSets = selected.reduce((s, e) => s + e.sets, 0);
  const estMinutes = Math.round(totalSets * 2.5);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ওয়ার্কআউট বিল্ডার</div>
        <div className="section-badge">{workouts.length}টি সেভড</div>
      </div>

      {/* Create Button */}
      {!showBuilder && (
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => setShowBuilder(true)}
          style={{
            width: '100%', padding: 14, borderRadius: 14, border: 'none',
            background: 'linear-gradient(135deg, var(--brand), var(--brand2))', color: '#FFF',
            fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontFamily: "'Plus Jakarta Sans'", boxShadow: '0 4px 16px var(--brand-glow)',
          }}>
          <Plus size={18} /> নতুন ওয়ার্কআউট তৈরি করুন
        </motion.button>
      )}

      {/* Builder */}
      <AnimatePresence>
        {showBuilder && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {/* Workout Name */}
            <div className="glass-card" style={{ padding: 14 }}>
              <input type="text" placeholder="ওয়ার্কআউটের নাম দিন..." value={woName} onChange={e => setWoName(e.target.value)}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 12, border: '1px solid var(--border2)',
                  background: 'var(--surface)', color: 'var(--ink)', fontSize: 15, fontWeight: 600,
                  outline: 'none', fontFamily: "'Plus Jakarta Sans'",
                }} />
            </div>

            {/* Selected Summary */}
            {selected.length > 0 && (
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <div className="glass-card" style={{ flex: 1, textAlign: 'center', padding: 10, marginBottom: 0 }}>
                  <Dumbbell size={16} color="var(--brand)" />
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: 'var(--ink)' }}>{selected.length}</div>
                  <div style={{ fontSize: 9, color: 'var(--ink4)' }}>ব্যায়াম</div>
                </div>
                <div className="glass-card" style={{ flex: 1, textAlign: 'center', padding: 10, marginBottom: 0 }}>
                  <Zap size={16} color="var(--amber)" />
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: 'var(--ink)' }}>{totalSets}</div>
                  <div style={{ fontSize: 9, color: 'var(--ink4)' }}>সেট</div>
                </div>
                <div className="glass-card" style={{ flex: 1, textAlign: 'center', padding: 10, marginBottom: 0 }}>
                  <Clock size={16} color="var(--blue)" />
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: 'var(--ink)' }}>~{estMinutes}</div>
                  <div style={{ fontSize: 9, color: 'var(--ink4)' }}>মিনিট</div>
                </div>
              </div>
            )}

            {/* Selected Exercises */}
            {selected.length > 0 && (
              <div className="glass-card" style={{ padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>নির্বাচিত ব্যায়াম ({selected.length})</div>
                {selected.map((ex, i) => (
                  <motion.div key={ex.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0',
                      borderBottom: i < selected.length - 1 ? '1px solid var(--border)' : 'none',
                    }}>
                    <span style={{ fontSize: 18 }}>{ex.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--ink4)' }}>{ex.muscle}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <input type="number" min="1" max="10" value={ex.sets} onChange={e => updateEx(ex.id, 'sets', e.target.value)}
                        style={{ width: 32, padding: '3px', borderRadius: 6, border: '1px solid var(--border2)', background: 'var(--card)', color: 'var(--ink)', fontSize: 12, textAlign: 'center', outline: 'none' }} />
                      <span style={{ fontSize: 11, color: 'var(--ink3)' }}>×</span>
                      <input type="number" min="1" max="100" value={ex.reps} onChange={e => updateEx(ex.id, 'reps', e.target.value)}
                        style={{ width: 32, padding: '3px', borderRadius: 6, border: '1px solid var(--border2)', background: 'var(--card)', color: 'var(--ink)', fontSize: 12, textAlign: 'center', outline: 'none' }} />
                      <button onClick={() => removeEx(ex.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--red)', padding: 2 }}>
                        <X size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Exercise Database */}
            <div className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>ব্যায়াম যোগ করুন</div>
              {/* Muscle Filter */}
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
                {MUSCLE_FILTERS.map(m => (
                  <button key={m} onClick={() => setMuscleFilter(m)}
                    style={{
                      padding: '4px 10px', borderRadius: 14, border: muscleFilter === m ? '1px solid var(--brand)' : '1px solid var(--border)',
                      background: muscleFilter === m ? 'var(--brand-glow)' : 'var(--card)', color: muscleFilter === m ? 'var(--brand)' : 'var(--ink3)',
                      fontSize: 10, fontWeight: 600, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'",
                    }}>{m}</button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {filteredEx.map(ex => {
                  const isAdded = selected.some(s => s.id === ex.id);
                  return (
                    <motion.div key={ex.id} whileTap={{ scale: 0.95 }} onClick={() => !isAdded && addEx(ex)}
                      style={{
                        padding: '10px 10px', borderRadius: 12, cursor: isAdded ? 'default' : 'pointer',
                        border: isAdded ? '1px solid var(--green)' : '1px solid var(--border)',
                        background: isAdded ? 'var(--green-bg)' : 'var(--card)',
                        opacity: isAdded ? 0.6 : 1, display: 'flex', alignItems: 'center', gap: 8,
                      }}>
                      <span style={{ fontSize: 18 }}>{ex.emoji}</span>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
                        <div style={{ fontSize: 9, color: 'var(--ink4)' }}>{ex.muscle}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button onClick={resetBuilder}
                style={{
                  flex: 1, padding: 12, borderRadius: 12, border: '1px solid var(--border2)', background: 'var(--card)',
                  color: 'var(--ink)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'",
                }}>বাতিল</button>
              <motion.button whileTap={{ scale: 0.95 }} onClick={saveWorkout}
                disabled={!woName.trim() || selected.length === 0}
                style={{
                  flex: 2, padding: 12, borderRadius: 12, border: 'none',
                  background: (!woName.trim() || selected.length === 0) ? 'var(--ink4)' : 'var(--brand)',
                  color: '#FFF', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'",
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}>
                <Save size={16} /> {editId ? 'আপডেট করুন' : 'সেভ করুন'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Saved Workouts */}
      {!showBuilder && workouts.map(wo => (
        <motion.div key={wo.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card" style={{ padding: 14, marginBottom: 10, cursor: 'pointer' }}
          onClick={() => setExpandedWo(expandedWo === wo.id ? null : wo.id)}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: 'linear-gradient(135deg, var(--brand-glow), var(--surface2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>💪</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{wo.name}</div>
                <div style={{ fontSize: 10, color: 'var(--ink4)' }}>
                  {wo.exercises.length} ব্যায়াম · {wo.exercises.reduce((s, e) => s + e.sets, 0)} সেট · ~{Math.round(wo.exercises.reduce((s, e) => s + e.sets, 0) * 2.5)} মিনিট
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={e => { e.stopPropagation(); startEdit(wo); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue)', padding: 4 }}>
                <Edit3 size={16} />
              </button>
              <button onClick={e => { e.stopPropagation(); deleteWo(wo.id); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--red)', padding: 4 }}>
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {expandedWo === wo.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}>
                <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10 }}>
                  {wo.exercises.map((ex, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0' }}>
                      <span style={{ fontSize: 14 }}>{ex.emoji}</span>
                      <div style={{ flex: 1, fontSize: 12, color: 'var(--ink2)' }}>{ex.name}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink3)' }}>{ex.sets}×{ex.reps}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {!showBuilder && workouts.length === 0 && (
        <div className="glass-card" style={{ textAlign: 'center', padding: 30 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🏗️</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>কোনো ওয়ার্কআউট নেই</div>
          <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4 }}>উপরের বাটনে ক্লিক করে তৈরি করুন!</div>
        </div>
      )}
    </div>
  );
}