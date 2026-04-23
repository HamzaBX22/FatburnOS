import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function WorkoutTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState('stopwatch'); // 'stopwatch' | 'countdown'
  const [presetSec, setPresetSec] = useState(60);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    if (running) return;
    setRunning(true);
  }, [running]);

  const pause = useCallback(() => {
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setSeconds(mode === 'countdown' ? presetSec : 0);
  }, [mode, presetSec]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (mode === 'countdown') {
            if (prev <= 1) {
              setRunning(false);
              return 0;
            }
            return prev - 1;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  useEffect(() => {
    if (mode === 'countdown') setSeconds(presetSec);
    else setSeconds(0);
    setRunning(false);
  }, [mode, presetSec]);

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const presets = [30, 45, 60, 90, 120, 180];

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">ওয়ার্কআউট টাইমার</div>
      </div>

      <div className="glass-card">
        <div className="chart-tabs" style={{ justifyContent: 'center' }}>
          <button className={`chart-tab ${mode === 'stopwatch' ? 'on' : ''}`} onClick={() => setMode('stopwatch')}>
            স্টপওয়াচ
          </button>
          <button className={`chart-tab ${mode === 'countdown' ? 'on' : ''}`} onClick={() => setMode('countdown')}>
            কাউন্টডাউন
          </button>
        </div>

        <div className="timer-display">{fmt(seconds)}</div>

        <div className="timer-controls">
          {!running ? (
            <motion.button whileTap={{ scale: 0.9 }} className="timer-btn active" onClick={start}>
              <Play size={16} style={{ marginRight: 6 }} /> শুরু
            </motion.button>
          ) : (
            <motion.button whileTap={{ scale: 0.9 }} className="timer-btn stop" onClick={pause}>
              <Pause size={16} style={{ marginRight: 6 }} /> পজ
            </motion.button>
          )}
          <motion.button whileTap={{ scale: 0.9 }} className="timer-btn" onClick={reset}>
            <RotateCcw size={16} style={{ marginRight: 6 }} /> রিসেট
          </motion.button>
        </div>

        {mode === 'countdown' && (
          <div className="timer-presets">
            {presets.map(p => (
              <button
                key={p}
                className={`timer-preset ${presetSec === p ? 'on' : ''}`}
                onClick={() => setPresetSec(p)}
              >
                {p >= 60 ? `${p / 60} মিনিট` : `${p} সেকেন্ড`}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
