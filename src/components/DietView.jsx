import React from 'react';
import { motion } from 'framer-motion';
import { DIET } from '../data';

export default function DietView() {
  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ডায়েট প্ল্যান</div>
        <div className="section-badge">ভেজ</div>
      </div>

      {DIET.map((d, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="diet-slot"
        >
          <div className="diet-time-label">{d.time}</div>
          <div className="diet-main">{d.meal}</div>
          <div className="diet-note">{d.note}</div>
        </motion.div>
      ))}

      <div className="golden-block">
        <div className="golden-title">সোনালী নিয়ম</div>
        <div className="golden-grid">
          {[
            { icon: '💪', title: 'প্রোটিন ১.৬–২ গ্রাম/কেজি', desc: 'প্রতিদিন নিশ্চিত করুন' },
            { icon: '😴', title: '৭–৮ ঘণ্টা ঘুম', desc: 'রিকভারি সবচেয়ে জরুরি' },
            { icon: '👟', title: '৮–১০ হাজার পদক্ষেপ', desc: 'প্রতিদিন হাঁটুন' },
            { icon: '💧', title: '৩–৪ লিটার পানি', desc: 'সারাদিন ধরে পান করুন' },
          ].map((g, i) => (
            <div key={i} className="golden-item">
              <span className="golden-icon">{g.icon}</span>
              <div className="golden-text">
                <strong>{g.title}</strong>{g.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
