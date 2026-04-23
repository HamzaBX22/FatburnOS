import React from 'react';
import { motion } from 'framer-motion';
import { FOODS } from '../data';

export default function FoodView() {
  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">পেট ভরা রাখার খাবার</div>
        <div className="section-badge">১০টি</div>
      </div>
      <div className="food-grid">
        {FOODS.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`food-card ${f.star ? 'star' : ''}`}
          >
            {f.star && <span className="star-mark">★ সেরা</span>}
            <span className="food-emoji">{f.e}</span>
            <div className="food-name">{f.n}</div>
            <div className="food-desc">{f.d}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
