import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WORKOUT } from '../data';

export default function WorkoutView() {
  const [openIdx, setOpenIdx] = useState(null);
  const today = new Date().getDay(); // 0=Sun
  const todayIdx = today === 0 ? 6 : today - 1; // Map to our 0-6 Mon-Sun

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">সাপ্তাহিক ব্যায়াম</div>
        <div className="section-badge">৭ দিন</div>
      </div>
      <div>
        {WORKOUT.map((w, i) => {
          const isToday = i === todayIdx;
          const isOpen = openIdx === i;
          const badgeText = w.type === 'c' ? 'কার্ডিও' : w.type === 'r' ? 'বিশ্রাম' : 'স্ট্রেংথ';
          const badgeClass = w.type === 'c' ? 'badge-c' : w.type === 'r' ? 'badge-r' : 'badge-s';

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`wo-day ${isToday ? 'today-marker' : ''}`}
              onClick={() => setOpenIdx(isOpen ? null : i)}
            >
              <div className="wo-head">
                <div>
                  <div className="wo-label">{w.d}{isToday ? ' · আজ' : ''}</div>
                  <div className="wo-title">{w.t}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`wo-badge ${badgeClass}`}>{badgeText}</span>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={18} color="var(--ink4)" />
                  </motion.div>
                </div>
              </div>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                      {w.exs.map(([nm, st], j) => (
                        <div key={j} className="ex-row">
                          <span className="ex-name">{nm}</span>
                          <span className="ex-sets">{st}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
