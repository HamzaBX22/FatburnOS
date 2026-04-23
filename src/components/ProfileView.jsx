import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Download, FileText, Bell, BellOff, Globe } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useLang } from '../context/LangContext';
import { exportProgressCSV, exportProgressPDF } from '../utils/export';
import { requestNotificationPermission, isNotificationEnabled, startReminders } from '../utils/notifications';
import { playSuccess } from '../utils/sounds';

export default function ProfileView({ history, weightLog }) {
  const { t, lang, toggleLang } = useLang();
  const [profile, setProfile] = useLocalStorage('fatburn_profile', {
    name: '', age: '', gender: 'male',
    currentWeight: '', goalWeight: '', heightCm: '',
    activity: 'sedentary',
  });
  const [showSaved, setShowSaved] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(isNotificationEnabled());

  const update = (key, val) => setProfile(p => ({ ...p, [key]: val }));

  const save = () => {
    playSuccess();
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  // TDEE Calculation (Mifflin-St Jeor)
  const calcTDEE = () => {
    const w = parseFloat(profile.currentWeight);
    const h = parseFloat(profile.heightCm);
    const a = parseFloat(profile.age);
    if (!w || !h || !a) return null;

    let bmr;
    if (profile.gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const multipliers = { sedentary: 1.2, lightActive: 1.375, moderateActive: 1.55, veryActive: 1.725 };
    return Math.round(bmr * (multipliers[profile.activity] || 1.2));
  };

  const tdee = calcTDEE();

  const enableNotifs = () => {
    requestNotificationPermission();
    setTimeout(() => {
      const enabled = isNotificationEnabled();
      setNotifEnabled(enabled);
      if (enabled) {
        startReminders(t('waterReminder'), t('waterReminderBody'), t('workoutReminder'), t('workoutReminderBody'));
      }
    }, 1000);
  };

  return (
    <div className="page">
      <div className="section-header" style={{ marginTop: 4 }}>
        <div className="section-title">{t('profileTitle')}</div>
      </div>

      {/* Avatar */}
      <div className="glass-card" style={{ textAlign: 'center', paddingTop: 24, paddingBottom: 24 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%', margin: '0 auto 12px',
          background: 'linear-gradient(135deg, var(--brand), var(--brand2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, color: '#FFF', boxShadow: '0 4px 20px var(--brand-glow)',
        }}>
          <User size={32} />
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>
          {profile.name || t('name')}
        </div>
        {tdee && (
          <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 4 }}>
            {t('tdeeResult')}: <strong style={{ color: 'var(--brand)' }}>{tdee} kcal</strong>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="glass-card">
        <div className="profile-form">
          <div className="bmi-inputs">
            <div className="bmi-field">
              <label>{t('name')}</label>
              <input type="text" value={profile.name} onChange={e => update('name', e.target.value)} placeholder="..." />
            </div>
            <div className="bmi-field">
              <label>{t('age')}</label>
              <input type="number" value={profile.age} onChange={e => update('age', e.target.value)} placeholder="25" />
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--ink4)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>
              {t('gender')}
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['male', 'female'].map(g => (
                <button key={g} onClick={() => update('gender', g)}
                  style={{
                    flex: 1, padding: '10px', borderRadius: 12, border: '1px solid var(--border2)',
                    background: profile.gender === g ? 'var(--brand)' : 'var(--card)',
                    color: profile.gender === g ? '#FFF' : 'var(--ink)',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                  {g === 'male' ? t('male') : t('female')}
                </button>
              ))}
            </div>
          </div>

          <div className="bmi-inputs">
            <div className="bmi-field">
              <label>{t('currentWeight')}</label>
              <input type="number" value={profile.currentWeight} onChange={e => update('currentWeight', e.target.value)} placeholder="70" />
            </div>
            <div className="bmi-field">
              <label>{t('goalWeight')}</label>
              <input type="number" value={profile.goalWeight} onChange={e => update('goalWeight', e.target.value)} placeholder="65" />
            </div>
          </div>

          <div className="bmi-inputs">
            <div className="bmi-field">
              <label>{t('height')}</label>
              <input type="number" value={profile.heightCm} onChange={e => update('heightCm', e.target.value)} placeholder="170" />
            </div>
            <div className="bmi-field">
              <label>{t('activityLevel')}</label>
              <select value={profile.activity} onChange={e => update('activity', e.target.value)}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 12,
                  border: '1px solid var(--border2)', background: 'var(--card)',
                  color: 'var(--ink)', fontSize: 13, fontFamily: "'Plus Jakarta Sans', sans-serif",
                  outline: 'none',
                }}>
                <option value="sedentary">{t('sedentary')}</option>
                <option value="lightActive">{t('lightActive')}</option>
                <option value="moderateActive">{t('moderateActive')}</option>
                <option value="veryActive">{t('veryActive')}</option>
              </select>
            </div>
          </div>

          <motion.button whileTap={{ scale: 0.95 }} onClick={save}
            style={{
              width: '100%', padding: 12, borderRadius: 12, border: 'none',
              background: 'var(--brand)', color: '#FFF', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
            {showSaved ? t('saved') : t('save')}
          </motion.button>

          {tdee && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{
                textAlign: 'center', marginTop: 16, padding: 16,
                background: 'var(--green-bg)', borderRadius: 14, border: '1px solid rgba(15,122,69,0.2)',
              }}>
              <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{t('tdeeResult')}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 42, color: 'var(--green)', letterSpacing: 2 }}>
                {tdee}
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink3)' }}>kcal/day — {t('tdeeDesc')}</div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="glass-card">
        <div className="settings-item" onClick={() => exportProgressCSV(history, profile, weightLog)} style={{ cursor: 'pointer' }}>
          <div className="settings-left">
            <div className="settings-icon" style={{ background: 'var(--blue-bg)' }}><Download size={18} color="var(--blue)" /></div>
            <div>
              <div className="settings-label">CSV {t('exportBtn')}</div>
              <div className="settings-sub">Spreadsheet format</div>
            </div>
          </div>
        </div>
        <div className="settings-item" onClick={() => exportProgressPDF(history, profile, weightLog)} style={{ cursor: 'pointer' }}>
          <div className="settings-left">
            <div className="settings-icon" style={{ background: 'rgba(192,32,15,0.1)' }}><FileText size={18} color="var(--red)" /></div>
            <div>
              <div className="settings-label">PDF {t('exportBtn')}</div>
              <div className="settings-sub">Print-ready report</div>
            </div>
          </div>
        </div>
        <div className="settings-item" onClick={enableNotifs} style={{ cursor: 'pointer' }}>
          <div className="settings-left">
            <div className="settings-icon" style={{ background: 'var(--amber-bg)' }}>
              {notifEnabled ? <Bell size={18} color="var(--amber)" /> : <BellOff size={18} color="var(--amber)" />}
            </div>
            <div>
              <div className="settings-label">{notifEnabled ? t('notifOn') : t('notifBtn')}</div>
              <div className="settings-sub">Water & workout alerts</div>
            </div>
          </div>
        </div>
        <div className="settings-item" onClick={toggleLang} style={{ cursor: 'pointer' }}>
          <div className="settings-left">
            <div className="settings-icon" style={{ background: 'var(--green-bg)' }}><Globe size={18} color="var(--green)" /></div>
            <div>
              <div className="settings-label">{t('language')}</div>
              <div className="settings-sub">{lang === 'bn' ? 'বাংলা → English' : 'English → বাংলা'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
