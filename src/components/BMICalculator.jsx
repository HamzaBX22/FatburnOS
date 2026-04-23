import React, { useState } from 'react';
import { motion } from 'framer-motion';
import useLocalStorage from '../hooks/useLocalStorage';

export default function BMICalculator() {
  const [weight, setWeight] = useLocalStorage('fatburn_bmi_weight', '');
  const [heightCm, setHeightCm] = useLocalStorage('fatburn_bmi_height', '');
  const [bmi, setBmi] = useState(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(heightCm) / 100;
    if (w > 0 && h > 0) {
      setBmi((w / (h * h)).toFixed(1));
    }
  };

  const getCategory = (val) => {
    const v = parseFloat(val);
    if (v < 18.5) return { text: 'কম ওজন (Underweight)', color: 'var(--blue)', bg: 'var(--blue-bg)' };
    if (v < 25) return { text: 'স্বাভাবিক (Normal)', color: 'var(--green)', bg: 'var(--green-bg)' };
    if (v < 30) return { text: 'অতিরিক্ত ওজন (Overweight)', color: 'var(--amber)', bg: 'var(--amber-bg)' };
    return { text: 'স্থূলতা (Obese)', color: 'var(--red)', bg: 'rgba(192,32,15,0.1)' };
  };

  const cat = bmi ? getCategory(bmi) : null;

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">BMI ক্যালকুলেটর</div>
      </div>

      <div className="glass-card">
        <div className="bmi-inputs">
          <div className="bmi-field">
            <label>ওজন (কেজি)</label>
            <input
              type="number"
              placeholder="৭০"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && calculate()}
            />
          </div>
          <div className="bmi-field">
            <label>উচ্চতা (সেমি)</label>
            <input
              type="number"
              placeholder="১৭০"
              value={heightCm}
              onChange={e => setHeightCm(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && calculate()}
            />
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={calculate}
          style={{
            width: '100%', padding: '12px', borderRadius: 12,
            border: 'none', background: 'var(--brand)', color: '#FFF',
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            marginBottom: bmi ? 16 : 0,
          }}
        >
          হিসাব করুন
        </motion.button>

        {bmi && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bmi-result"
          >
            <div className="bmi-value" style={{ color: cat.color }}>{bmi}</div>
            <div style={{ fontSize: 12, color: 'var(--ink3)' }}>BMI স্কোর</div>
            <div className="bmi-category" style={{ background: cat.bg, color: cat.color }}>
              {cat.text}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
