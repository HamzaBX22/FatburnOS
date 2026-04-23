import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const AI_RESPONSES = {
  'ক্ষুধা': 'ক্ষুধা নিয়ন্ত্রণে কিছু টিপস:\n\n1. 🥛 প্রথমে এক গ্লাস পানি পান করুন\n2. 🥚 প্রোটিন সমৃদ্ধ খাবার খান\n3. 🍎 আঁশযুক্ত ফল খান (আপেল, কলা)\n4. ⏰ ১০ মিনিট অপেক্ষা করুন — অনেক সময় ক্ষুধা চলে যায়!',
  'পানি': 'পানি পান করা কেন জরুরি:\n\n💧 মেটাবলিজম ৩০% বাড়ায়\n💧 ক্ষুধা কমায়\n💧 ত্বক ভালো রাখে\n💧 দিনে ৩-৪ লিটার পানি পান করুন\n\n💡 টিপ: প্রতিটি খাবারের আগে ১ গ্লাস পানি পান করুন!',
  'ব্যায়াম': 'ব্যায়ামের সেরা সময়:\n\n🌅 সকালে খালি পেটে হাঁটা → সরাসরি ফ্যাট বার্ন\n💪 বিকেলে স্ট্রেংথ ট্রেনিং → পেশী গঠন\n🏃 ব্যায়ামের আগে কলা + কফি খান\n🥛 ব্যায়ামের পরে হোয়ে প্রোটিন নিন\n\nমনে রাখবেন: আগে স্ট্রেংথ, তারপর কার্ডিও!',
  'ঘুম': 'ভালো ঘুমের জন্য:\n\n😴 ৭-৮ ঘণ্টা ঘুমান\n📱 ঘুমের ১ ঘণ্টা আগে ফোন বন্ধ করুন\n🌡️ ঠান্ডা ঘরে ঘুমান\n🥛 ঘুমের আগে দুধ পান করুন\n\n⚠️ কম ঘুম = বেশি ক্ষুধা হরমোন (Ghrelin)!',
  'ওজন': 'ওজন কমানোর সোনালী সূত্র:\n\n1. ক্যালোরি ঘাটতি তৈরি করুন (৩০০-৫০০ kcal)\n2. প্রোটিন বাড়ান (১.৬-২ গ্রাম/কেজি)\n3. স্ট্রেংথ ট্রেনিং করুন\n4. ১২ ঘণ্টা ফাস্টিং মানুন\n5. ধৈর্য ধরুন — সপ্তাহে ০.৫-১ কেজি টার্গেট!',
  'প্রোটিন': 'প্রোটিনের সেরা উৎস:\n\n🥚 ডিম (৩টি) = ১৮ গ্রাম\n🍗 চিকেন ব্রেস্ট (১০০গ্রাম) = ৩১ গ্রাম\n🧀 পনির (১০০গ্রাম) = ২৫ গ্রাম\n🥛 দুধ (১ গ্লাস) = ৮ গ্রাম\n🍲 ডাল (১ বাটি) = ১৮ গ্রাম\n\n💡 প্রতিবেলায় ৩০-৪০ গ্রাম প্রোটিন রাখুন!',
  'default': 'আমি আপনার ফিটনেস কোচ! 🔥\n\nনিচের বিষয়গুলো নিয়ে জিজ্ঞেস করুন:\n• ক্ষুধা নিয়ন্ত্রণ\n• পানি পান\n• ব্যায়াম\n• ঘুম\n• ওজন কমানো\n• প্রোটিন\n\nযেকোনো ফিটনেস প্রশ্ন করুন!',
};

function getAIResponse(msg) {
  const lower = msg.toLowerCase();
  for (const key of Object.keys(AI_RESPONSES)) {
    if (key !== 'default' && lower.includes(key)) {
      return AI_RESPONSES[key];
    }
  }
  // Check fallback keywords
  if (lower.includes('hunger') || lower.includes('ক্ষিদে') || lower.includes('ক্ষিধা') || lower.includes('খিদে')) return AI_RESPONSES['ক্ষুধা'];
  if (lower.includes('water') || lower.includes('পানি') || lower.includes('জল')) return AI_RESPONSES['পানি'];
  if (lower.includes('exercise') || lower.includes('workout') || lower.includes('ব্যায়াম')) return AI_RESPONSES['ব্যায়াম'];
  if (lower.includes('sleep') || lower.includes('ঘুম')) return AI_RESPONSES['ঘুম'];
  if (lower.includes('weight') || lower.includes('ওজন') || lower.includes('মোটা') || lower.includes('চর্বি') || lower.includes('fat')) return AI_RESPONSES['ওজন'];
  if (lower.includes('protein') || lower.includes('প্রোটিন')) return AI_RESPONSES['প্রোটিন'];
  return AI_RESPONSES['default'];
}

const QUICK_REPLIES = [
  'ক্ষুধা কিভাবে কমাবো?',
  'কতটা পানি পান করব?',
  'ব্যায়াম কখন করব?',
  'ওজন কমানোর উপায়?',
  'প্রোটিন কোথায় পাব?',
];

export default function AICoach({ onChatUsed }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'আসসালামু আলাইকুম! 👋\nআমি আপনার FatBurn AI কোচ।\nফিটনেস নিয়ে যেকোনো প্রশ্ন করুন!' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    if (onChatUsed) onChatUsed();

    // Simulate typing delay
    setTimeout(() => {
      const response = getAIResponse(text);
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    }, 500 + Math.random() * 500);
  };

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">AI ফিটনেস কোচ</div>
        <div className="section-badge">🤖 অনলাইন</div>
      </div>

      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-avatar">🔥</div>
          <div className="chat-header-text">
            <h3>FatBurn AI কোচ</h3>
            <p>আপনার ব্যক্তিগত ফিটনেস সহকারী</p>
          </div>
          <div className="chat-online-dot" />
        </div>
        <div className="chat-messages">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`chat-msg ${m.role}`}
              style={{ whiteSpace: 'pre-line' }}
            >
              {m.text}
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <div className="quick-replies">
          {QUICK_REPLIES.map((q, i) => (
            <button key={i} className="quick-reply" onClick={() => sendMessage(q)}>
              {q}
            </button>
          ))}
        </div>
        <div className="chat-input-area">
          <input
            className="chat-input"
            placeholder="আপনার প্রশ্ন লিখুন..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          />
          <button className="chat-send" onClick={() => sendMessage(input)}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
