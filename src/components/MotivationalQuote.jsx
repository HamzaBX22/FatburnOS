import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const QUOTES = [
  { bn: 'তুমি যা খাও, তুমি তাই। তাই ভালো কিছু খাও।', en: 'You are what you eat. So eat something good.', author: '' },
  { bn: 'শরীর তোমার মন্দির। এটাকে পরিষ্কার ও শক্তিশালী রাখো।', en: 'Your body is your temple. Keep it clean and strong.', author: '' },
  { bn: 'একটি সুস্থ বাইরে একটি সুস্থ ভেতর দিয়ে শুরু হয়।', en: 'A healthy outside starts from a healthy inside.', author: '' },
  { bn: 'কঠিন সময় চিরকাল থাকে না, কিন্তু কঠিন মানুষ থাকে।', en: 'Tough times never last, but tough people do.', author: '' },
  { bn: 'আজকের কষ্ট আগামীকালের শক্তি।', en: "Today's pain is tomorrow's strength.", author: '' },
  { bn: 'তুমি তোমার শরীরের সাথে যা করো, তা তোমার মনকেও প্রভাবিত করে।', en: 'What you do to your body affects your mind too.', author: '' },
  { bn: 'ছোট ছোট পদক্ষেপ বড় পরিবর্তন আনে।', en: 'Small steps lead to big changes.', author: '' },
  { bn: 'হাল ছেড়ো না। শুরুটা সবসময় কঠিন।', en: "Don't give up. The beginning is always hard.", author: '' },
  { bn: 'তোমার একমাত্র প্রতিদ্বন্দ্বী গতকালের তুমি।', en: 'Your only competition is yesterday you.', author: '' },
  { bn: 'সুস্থ থাকা কোনো লক্ষ্য নয়, এটা জীবনযাপনের পদ্ধতি।', en: "Being healthy isn't a goal, it's a way of living.", author: '' },
  { bn: 'তুমি যদি ক্লান্ত হও, তাহলে বিশ্রাম নাও — কিন্তু হাল ছেড়ো না।', en: 'If you are tired, rest — but never quit.', author: '' },
  { bn: 'প্রতিটি ওয়ার্কআউট তোমাকে আরেকটু শক্তিশালী করে।', en: 'Every workout makes you a little stronger.', author: '' },
  { bn: 'শৃঙ্খলা হলো লক্ষ্য আর সাফল্যের মধ্যে সেতু।', en: 'Discipline is the bridge between goals and accomplishment.', author: '' },
  { bn: 'তোমার শরীর তোমার কথা শোনে — ভালো নির্দেশ দাও।', en: 'Your body hears everything your mind says. Tell it good things.', author: '' },
  { bn: 'আজ থেকে এক বছর পর তুমি আজকে শুরু করেছিলে বলে খুশি হবে।', en: 'A year from now, you will be glad you started today.', author: '' },
  { bn: '১% উন্নতি প্রতিদিন = ৩৭ গুণ এক বছরে।', en: '1% improvement daily = 37x in one year.', author: '' },
  { bn: 'পানি পান করো। ঘুমাও। ব্যায়াম করো। পুনরাবৃত্তি করো।', en: 'Drink water. Sleep. Exercise. Repeat.', author: '' },
  { bn: 'তুমি যত বেশি ঘাম ঝরাবে, তত কম আফসোস করবে।', en: 'The more you sweat, the less you regret.', author: '' },
  { bn: 'সফলতা একটি অভ্যাস, একটি ঘটনা নয়।', en: 'Success is a habit, not an event.', author: '' },
  { bn: 'তোমার শরীরকে ভালোবাসো, সেও তোমাকে ভালোবাসবে।', en: 'Love your body and it will love you back.', author: '' },
];

export default function MotivationalQuote() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    setIdx(dayOfYear % QUOTES.length);
  }, []);

  const quote = QUOTES[idx];
  const nextQuote = () => setIdx(i => (i + 1) % QUOTES.length);
  const prevQuote = () => setIdx(i => (i - 1 + QUOTES.length) % QUOTES.length);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">আজকের অনুপ্রেরণা</div>
      </div>

      <motion.div
        key={idx}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'var(--topbar-bg)', borderRadius: 24, padding: '40px 28px',
          textAlign: 'center', border: '1px solid rgba(255,255,255,0.06)',
          position: 'relative', overflow: 'hidden', marginBottom: 14,
        }}
      >
        <div style={{
          position: 'absolute', top: -30, right: -30, fontSize: 120, opacity: 0.04, pointerEvents: 'none',
        }}>💪</div>

        <div style={{ fontSize: 48, marginBottom: 16 }}>🔥</div>
        <div style={{
          fontFamily: "'Plus Jakarta Sans'", fontSize: 18, fontWeight: 600,
          color: '#FFF', lineHeight: 1.7, marginBottom: 12,
        }}>
          "{quote.bn}"
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', lineHeight: 1.6 }}>
          "{quote.en}"
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
          <button onClick={prevQuote} style={{
            padding: '8px 20px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)',
            fontSize: 12, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'",
          }}>← আগের</button>
          <button onClick={nextQuote} style={{
            padding: '8px 20px', borderRadius: 20, border: '1px solid var(--brand)',
            background: 'var(--brand)', color: '#FFF',
            fontSize: 12, cursor: 'pointer', fontWeight: 600, fontFamily: "'Plus Jakarta Sans'",
          }}>পরের →</button>
        </div>
      </motion.div>

      {/* Mini quote grid */}
      <div className="glass-card">
        <div className="track-title">আরও উক্তি</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {QUOTES.slice(0, 5).filter((_, i) => i !== idx).map((q, i) => (
            <div key={i} style={{
              padding: '10px 14px', borderRadius: 12, background: 'var(--surface2)',
              fontSize: 12, color: 'var(--ink2)', lineHeight: 1.6,
              borderLeft: '3px solid var(--brand)',
            }}>
              "{q.bn}"
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
