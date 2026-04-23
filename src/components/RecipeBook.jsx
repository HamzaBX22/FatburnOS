import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Clock, Flame as FireIcon } from 'lucide-react';
import { useLang } from '../context/LangContext';

const RECIPES = [
  {
    emoji: '🥗', name: 'চিকেন সালাদ বোল', cal: '~320 kcal', time: '১৫ মিনিট',
    nameEn: 'Chicken Salad Bowl', calEn: '~320 kcal', timeEn: '15 min',
    ingredients: ['গ্রিল্ড চিকেন ব্রেস্ট ১০০গ্রাম', 'মিক্সড সবুজ সালাদ', 'শসা ও টমেটো', 'অলিভ অয়েল ১ চামচ', 'লেবুর রস'],
    ingredientsEn: ['100g grilled chicken breast', 'Mixed greens', 'Cucumber & tomato', '1 tbsp olive oil', 'Lemon juice'],
    steps: ['চিকেন গ্রিল করুন, ছোট টুকরা করুন', 'সব সবজি কেটে বোলে রাখুন', 'অলিভ অয়েল ও লেবুর রস দিয়ে মেশান'],
    stepsEn: ['Grill chicken, cut into pieces', 'Chop veggies in a bowl', 'Drizzle olive oil and lemon juice'],
  },
  {
    emoji: '🍳', name: 'প্রোটিন অমলেট', cal: '~280 kcal', time: '১০ মিনিট',
    nameEn: 'Protein Omelette', calEn: '~280 kcal', timeEn: '10 min',
    ingredients: ['ডিম ৩টি (১ পূর্ণ + ২ সাদা)', 'পেঁয়াজ ও ক্যাপসিকাম কুচি', 'পনির ২০গ্রাম', 'লবণ ও গোলমরিচ'],
    ingredientsEn: ['3 eggs (1 whole + 2 whites)', 'Chopped onion & capsicum', '20g cheese', 'Salt & pepper'],
    steps: ['ডিম ফেটিয়ে সবজি মেশান', 'প্যানে অল্প তেলে ঢালুন', 'পনির দিয়ে ভাঁজ করুন'],
    stepsEn: ['Beat eggs, mix veggies', 'Pour in lightly oiled pan', 'Add cheese and fold'],
  },
  {
    emoji: '🥣', name: 'ওভারনাইট ওটস', cal: '~300 kcal', time: '৫ মিনিট',
    nameEn: 'Overnight Oats', calEn: '~300 kcal', timeEn: '5 min prep',
    ingredients: ['ওটস ৫০গ্রাম', 'দই ১০০গ্রাম', 'বাদাম ৫-৬টি', 'মধু ১ চামচ', 'কলা আধাটি'],
    ingredientsEn: ['50g oats', '100g yogurt', '5-6 almonds', '1 tbsp honey', 'Half banana'],
    steps: ['সব উপকরণ একটি জারে মিশিয়ে নিন', 'ফ্রিজে রাতভর রেখে দিন', 'সকালে বের করে খান'],
    stepsEn: ['Mix all in a jar', 'Refrigerate overnight', 'Eat in the morning'],
  },
  {
    emoji: '🍲', name: 'মসুর ডাল স্যুপ', cal: '~200 kcal', time: '২৫ মিনিট',
    nameEn: 'Lentil Soup', calEn: '~200 kcal', timeEn: '25 min',
    ingredients: ['মসুর ডাল ১ কাপ', 'পেঁয়াজ, রসুন, আদা', 'হলুদ ও জিরা গুঁড়া', 'টমেটো ১টি', 'লবণ'],
    ingredientsEn: ['1 cup lentils', 'Onion, garlic, ginger', 'Turmeric & cumin', '1 tomato', 'Salt'],
    steps: ['ডাল ধুয়ে পানিতে সিদ্ধ করুন', 'আলাদা প্যানে মশলা ভাজুন', 'সব একসাথে মিশিয়ে ফুটিয়ে নিন'],
    stepsEn: ['Wash and boil lentils', 'Sauté spices separately', 'Mix all and simmer'],
  },
  {
    emoji: '🥤', name: 'গ্রিন স্মুদি', cal: '~180 kcal', time: '৫ মিনিট',
    nameEn: 'Green Smoothie', calEn: '~180 kcal', timeEn: '5 min',
    ingredients: ['পালং শাক ১ মুঠো', 'কলা ১টি', 'দই ১০০গ্রাম', 'বাদাম দুধ ১০০মিলি', 'মধু'],
    ingredientsEn: ['1 handful spinach', '1 banana', '100g yogurt', '100ml almond milk', 'Honey'],
    steps: ['সব উপকরণ ব্লেন্ডারে দিন', '৩০ সেকেন্ড ব্লেন্ড করুন', 'ঠান্ডা পরিবেশন করুন'],
    stepsEn: ['Add all to blender', 'Blend 30 seconds', 'Serve chilled'],
  },
  {
    emoji: '🍗', name: 'ট্যান্ডুরি চিকেন', cal: '~250 kcal', time: '৩০ মিনিট',
    nameEn: 'Tandoori Chicken', calEn: '~250 kcal', timeEn: '30 min',
    ingredients: ['চিকেন লেগ/ব্রেস্ট ২০০গ্রাম', 'দই ৫০গ্রাম', 'ট্যান্ডুরি মশলা', 'লেবুর রস, আদা-রসুন পেস্ট'],
    ingredientsEn: ['200g chicken leg/breast', '50g yogurt', 'Tandoori spice mix', 'Lemon, ginger-garlic paste'],
    steps: ['চিকেনে কাট দিয়ে ম্যারিনেড মাখুন', '২ ঘণ্টা ফ্রিজে রাখুন', 'ওভেনে বা এয়ার ফ্রায়ারে সেঁকুন'],
    stepsEn: ['Score chicken, apply marinade', 'Refrigerate 2 hours', 'Bake or air fry'],
  },
  {
    emoji: '🧆', name: 'ছোলা টিক্কা', cal: '~220 kcal', time: '২০ মিনিট',
    nameEn: 'Chickpea Tikka', calEn: '~220 kcal', timeEn: '20 min',
    ingredients: ['সিদ্ধ ছোলা ১ কাপ', 'ক্যাপসিকাম ও পেঁয়াজ', 'দই, হলুদ, মরিচ গুঁড়া', 'অল্প তেল'],
    ingredientsEn: ['1 cup boiled chickpeas', 'Capsicum & onion', 'Yogurt, turmeric, chili', 'Little oil'],
    steps: ['ছোলা ও সবজি একসাথে মশলা মাখুন', 'কাঠিতে গেঁথে নিন', 'ওভেন বা তাওয়ায় সেঁকুন'],
    stepsEn: ['Mix chickpeas & veggies with spice', 'Thread on skewers', 'Bake or pan fry'],
  },
  {
    emoji: '🥒', name: 'শসা-পনির র‍্যাপ', cal: '~260 kcal', time: '১০ মিনিট',
    nameEn: 'Cucumber Paneer Wrap', calEn: '~260 kcal', timeEn: '10 min',
    ingredients: ['আটার রুটি/টর্টিলা ১টি', 'পনির স্লাইস ৫০গ্রাম', 'শসা ও গাজর কুচি', 'পুদিনা চাটনি'],
    ingredientsEn: ['1 roti/tortilla', '50g paneer slices', 'Cucumber & carrot', 'Mint chutney'],
    steps: ['রুটিতে চাটনি মাখুন', 'পনির ও সবজি সাজান', 'রোল করে কেটে পরিবেশন করুন'],
    stepsEn: ['Spread chutney on roti', 'Arrange paneer & veggies', 'Roll up and serve'],
  },
  {
    emoji: '🍵', name: 'ফ্যাট বার্ন চা', cal: '~5 kcal', time: '৫ মিনিট',
    nameEn: 'Fat Burn Tea', calEn: '~5 kcal', timeEn: '5 min',
    ingredients: ['গ্রিন টি ১ ব্যাগ', 'আদা কুচি', 'লেবুর রস', 'দারুচিনি গুঁড়া এক চিমটি'],
    ingredientsEn: ['1 green tea bag', 'Grated ginger', 'Lemon juice', 'Pinch of cinnamon'],
    steps: ['পানি ফুটিয়ে আদা দিন', 'গ্রিন টি ব্যাগ ৩ মিনিট ভিজিয়ে রাখুন', 'লেবু ও দারুচিনি মিশিয়ে পান করুন'],
    stepsEn: ['Boil water with ginger', 'Steep tea bag 3 min', 'Add lemon & cinnamon'],
  },
  {
    emoji: '🥜', name: 'প্রোটিন এনার্জি বল', cal: '~150 kcal (×2)', time: '১৫ মিনিট',
    nameEn: 'Protein Energy Balls', calEn: '~150 kcal (×2)', timeEn: '15 min',
    ingredients: ['ওটস ১ কাপ', 'পিনাট বাটার ৩ চামচ', 'মধু ২ চামচ', 'ডার্ক চকোলেট চিপস'],
    ingredientsEn: ['1 cup oats', '3 tbsp peanut butter', '2 tbsp honey', 'Dark chocolate chips'],
    steps: ['সব একসাথে মিশিয়ে নিন', 'ছোট বলের আকারে গড়ুন', 'ফ্রিজে ৩০ মিনিট রাখুন'],
    stepsEn: ['Mix all together', 'Roll into small balls', 'Refrigerate 30 min'],
  },
];

export default function RecipeBook() {
  const { t, lang } = useLang();
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">{t('recipesTitle')}</div>
        <div className="section-badge">{t('recipeCount')}</div>
      </div>

      {RECIPES.map((r, i) => {
        const isOpen = openIdx === i;
        const name = lang === 'en' ? r.nameEn : r.name;
        const cal = lang === 'en' ? r.calEn : r.cal;
        const time = lang === 'en' ? r.timeEn : r.time;
        const ingr = lang === 'en' ? r.ingredientsEn : r.ingredients;
        const stps = lang === 'en' ? r.stepsEn : r.steps;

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
              <span style={{ fontSize: 32 }}>{r.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{name}</div>
                <div style={{ display: 'flex', gap: 10, marginTop: 3 }}>
                  <span style={{ fontSize: 11, color: 'var(--brand)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3 }}>
                    <FireIcon size={12} /> {cal}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--ink3)', display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={12} /> {time}
                  </span>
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
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{t('ingredients')}</div>
                    <ul style={{ paddingLeft: 18, marginBottom: 12 }}>
                      {ingr.map((item, j) => (
                        <li key={j} style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.8 }}>{item}</li>
                      ))}
                    </ul>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{t('howTo')}</div>
                    <ol style={{ paddingLeft: 18 }}>
                      {stps.map((step, j) => (
                        <li key={j} style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.8 }}>{step}</li>
                      ))}
                    </ol>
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
