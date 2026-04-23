import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../context/LangContext';

const EXERCISES = [
  {
    emoji: '🏋️', name: 'বেঞ্চ প্রেস', nameEn: 'Bench Press',
    muscles: 'বুক, কাঁধ, ট্রাইসেপ', musclesEn: 'Chest, Shoulders, Triceps',
    reps: '৪ সেট × ৬-৮ রেপস', repsEn: '4 sets × 6-8 reps',
    steps: [
      'বেঞ্চে চিত হয়ে শুয়ে পড়ুন, পা মাটিতে সমতলভাবে রাখুন',
      'কাঁধের চেয়ে কিছুটা বেশি চওড়া করে বার ধরুন',
      'বার ধীরে ধীরে বুকের কাছে নামিয়ে আনুন',
      'শ্বাস ছাড়তে ছাড়তে বার উপরে ঠেলে দিন',
      'শীর্ষে পৌঁছে সামান্য বিরতি নিন, তারপর আবার নামান',
    ],
    stepsEn: [
      'Lie flat on the bench, feet flat on the floor',
      'Grip the bar slightly wider than shoulder-width',
      'Lower the bar slowly to your chest',
      'Push the bar up while exhaling',
      'Pause briefly at the top, then lower again',
    ],
    tips: 'পিঠ সম্পূর্ণ সমতল রাখুন, কোমর বাঁকাবেন না।',
    tipsEn: "Keep your back flat, don't arch your lower back.",
  },
  {
    emoji: '🦵', name: 'স্কোয়াট', nameEn: 'Squat',
    muscles: 'কোয়াড, হ্যামস্ট্রিং, গ্লুটস', musclesEn: 'Quads, Hamstrings, Glutes',
    reps: '৪ সেট × ৬-৮ রেপস', repsEn: '4 sets × 6-8 reps',
    steps: [
      'পা কাঁধ বরাবর ফাঁক করে দাঁড়ান',
      'বার্বেল ঘাড়ের পেছনে রাখুন',
      'বুক উঁচু রেখে হাঁটু বাঁকিয়ে নিচে নামুন',
      'উরু মাটির সমান্তরাল হলে থামুন',
      'হিল দিয়ে ঠেলে উপরে উঠুন',
    ],
    stepsEn: [
      'Stand with feet shoulder-width apart',
      'Place barbell on upper back',
      'Keep chest up, bend knees and lower down',
      'Stop when thighs are parallel to floor',
      'Push through heels to stand up',
    ],
    tips: 'হাঁটু পায়ের আঙুলের বাইরে যাওয়া উচিত নয়।',
    tipsEn: 'Knees should not go past your toes.',
  },
  {
    emoji: '🏃', name: 'ইনক্লাইন ওয়াক', nameEn: 'Incline Walk',
    muscles: 'কার্ডিও, পায়ের পেশী', musclesEn: 'Cardio, Leg muscles',
    reps: '১০-১৫ মিনিট', repsEn: '10-15 minutes',
    steps: [
      'ট্রেডমিলে ইনক্লাইন ১০-১২% সেট করুন',
      'গতি ৫-৬ কিমি/ঘণ্টা রাখুন',
      'সোজা হয়ে হাঁটুন, হাত স্বাভাবিক দোলান',
      'শ্বাস-প্রশ্বাস স্বাভাবিক রাখুন',
    ],
    stepsEn: [
      'Set treadmill incline to 10-12%',
      'Keep speed at 5-6 km/h',
      'Walk upright, swing arms naturally',
      'Maintain steady breathing',
    ],
    tips: 'খালি পেটে করলে সরাসরি ফ্যাট বার্ন হয়।',
    tipsEn: 'Doing this fasted directly burns fat.',
  },
  {
    emoji: '💪', name: 'পুল-আপ', nameEn: 'Pull-Up',
    muscles: 'পিঠ, বাইসেপ, কোর', musclesEn: 'Back, Biceps, Core',
    reps: '৪ সেট × ৮-১০ রেপস', repsEn: '4 sets × 8-10 reps',
    steps: [
      'বার কাঁধের চেয়ে সামান্য চওড়া করে ধরুন',
      'শরীর সোজা ঝুলুন, পা ভাঁজ করুন',
      'বুক বারের কাছে টেনে আনুন',
      'ধীরে ধীরে নিচে নামুন',
    ],
    stepsEn: [
      'Grip bar slightly wider than shoulders',
      'Hang with body straight, bend knees',
      'Pull chest towards the bar',
      'Lower down slowly',
    ],
    tips: 'না পারলে ব্যান্ড-অ্যাসিস্টেড পুল-আপ দিয়ে শুরু করুন।',
    tipsEn: 'Use assisted bands if you can\'t do full pull-ups.',
  },
  {
    emoji: '🧘', name: 'প্ল্যাঙ্ক', nameEn: 'Plank',
    muscles: 'কোর, কাঁধ', musclesEn: 'Core, Shoulders',
    reps: '৩ সেট × ৩০-৬০ সেকেন্ড', repsEn: '3 sets × 30-60 sec',
    steps: [
      'কনুই ও পায়ের আঙুলের উপর ভর দিন',
      'শরীর সোজা একটি লাইনে রাখুন',
      'পেটের পেশী টাইট রাখুন',
      'শ্বাস স্বাভাবিক রাখুন',
    ],
    stepsEn: [
      'Rest on elbows and toes',
      'Keep body in a straight line',
      'Engage core muscles',
      'Breathe normally',
    ],
    tips: 'কোমর ঝুলে পড়তে দেবেন না, পেট টাইট রাখুন।',
    tipsEn: 'Don\'t let hips sag. Keep abs tight.',
  },
  {
    emoji: '🏋️‍♂️', name: 'ডেডলিফট', nameEn: 'Deadlift',
    muscles: 'পিঠ, হ্যামস্ট্রিং, গ্লুটস', musclesEn: 'Back, Hamstrings, Glutes',
    reps: '৩ সেট × ৫-৬ রেপস', repsEn: '3 sets × 5-6 reps',
    steps: [
      'পা কাঁধ বরাবর ফাঁক, বার পায়ের মাঝে',
      'হাঁটু বাঁকিয়ে বার ধরুন',
      'পিঠ সোজা রেখে দাঁড়ান',
      'ধীরে ধীরে বার নামান',
    ],
    stepsEn: [
      'Feet shoulder-width, bar over mid-foot',
      'Bend knees, grip the bar',
      'Keep back straight, stand up',
      'Lower the bar slowly',
    ],
    tips: 'পিঠ গোল করবেন না, সবসময় সোজা রাখুন।',
    tipsEn: 'Never round your back — keep it straight.',
  },
  {
    emoji: '🤸', name: 'বর্পি', nameEn: 'Burpee',
    muscles: 'ফুল বডি কার্ডিও', musclesEn: 'Full Body Cardio',
    reps: '৩ সেট × ১০ রেপস', repsEn: '3 sets × 10 reps',
    steps: [
      'দাঁড়িয়ে থেকে স্কোয়াট পজিশনে নামুন',
      'পা পেছনে ঠেলে পুশআপ পজিশনে যান',
      'একটি পুশআপ করুন',
      'পা সামনে এনে লাফ দিয়ে উঠুন',
    ],
    stepsEn: [
      'Drop into a squat position',
      'Kick feet back to push-up position',
      'Do one push-up',
      'Jump feet forward and jump up',
    ],
    tips: 'HIIT-এ দারুণ কাজ করে, ৩০ সেকেন্ড বিশ্রাম নিন প্রতি সেটে।',
    tipsEn: 'Great for HIIT — rest 30 sec between sets.',
  },
  {
    emoji: '🦾', name: 'শোল্ডার প্রেস', nameEn: 'Shoulder Press',
    muscles: 'কাঁধ, ট্রাইসেপ', musclesEn: 'Shoulders, Triceps',
    reps: '৪ সেট × ৮ রেপস', repsEn: '4 sets × 8 reps',
    steps: [
      'বসে বা দাঁড়িয়ে ডাম্বেল কাঁধ বরাবর ধরুন',
      'হাত সোজা উপরে ঠেলে তুলুন',
      'শীর্ষে বিরতি নিন',
      'ধীরে কাঁধ বরাবর নামান',
    ],
    stepsEn: [
      'Hold dumbbells at shoulder height',
      'Press straight up overhead',
      'Pause at the top',
      'Lower slowly to shoulders',
    ],
    tips: 'কোমর বাঁকাবেন না, পেট টাইট রাখুন।',
    tipsEn: 'Don\'t arch your back — keep core tight.',
  },
];

export default function ExerciseGuide() {
  const { t, lang } = useLang();
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">{t('exGuideTitle')}</div>
        <div className="section-badge">{t('exGuideCount')}</div>
      </div>

      {EXERCISES.map((ex, i) => {
        const isOpen = openIdx === i;
        const name = lang === 'en' ? ex.nameEn : ex.name;
        const muscles = lang === 'en' ? ex.musclesEn : ex.muscles;
        const reps = lang === 'en' ? ex.repsEn : ex.reps;
        const steps = lang === 'en' ? ex.stepsEn : ex.steps;
        const tips = lang === 'en' ? ex.tipsEn : ex.tips;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card"
            style={{ cursor: 'pointer', marginBottom: 10 }}
            onClick={() => setOpenIdx(isOpen ? null : i)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: 'linear-gradient(135deg, var(--brand-glow), var(--surface2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, flexShrink: 0,
              }}>
                {ex.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>
                  {t('muscles')} {muscles} · {reps}
                </div>
              </div>
              <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                <ChevronDown size={18} color="var(--ink4)" />
              </motion.div>
            </div>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{t('steps')}</div>
                    <ol style={{ paddingLeft: 18, marginBottom: 12 }}>
                      {steps.map((s, j) => (
                        <li key={j} style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.9 }}>{s}</li>
                      ))}
                    </ol>
                    <div style={{
                      padding: '10px 14px', borderRadius: 10,
                      background: 'var(--amber-bg)', border: '1px solid rgba(184,109,0,0.2)',
                      fontSize: 12, color: 'var(--amber)', fontWeight: 600,
                    }}>
                      💡 {tips}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
