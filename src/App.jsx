import { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LangProvider, useLang } from './context/LangContext';
import useLocalStorage from './hooks/useLocalStorage';
import { playClick } from './utils/sounds';

import TopBar from './components/TopBar';
import RulesView from './components/RulesView';
import FoodView from './components/FoodView';
import FoodDiary from './components/FoodDiary';
import WorkoutView from './components/WorkoutView';
import WorkoutCompletion from './components/WorkoutCompletion';
import CustomWorkoutBuilder from './components/CustomWorkoutBuilder';
import DietView from './components/DietView';
import TrackView from './components/TrackView';
import ProgressChart from './components/ProgressChart';
import WeightTracker from './components/WeightTracker';
import MeasurementTracker from './components/MeasurementTracker';
import SleepTracker from './components/SleepTracker';
import MoodJournal from './components/MoodJournal';
import CalorieDeficitCalc from './components/CalorieDeficitCalc';
import AICoach from './components/AICoach';
import WorkoutTimer from './components/WorkoutTimer';
import RecipeBook from './components/RecipeBook';
import ExerciseGuide from './components/ExerciseGuide';
import BMICalculator from './components/BMICalculator';
import BadgeSystem from './components/BadgeSystem';
import MotivationalQuote from './components/MotivationalQuote';
import ProfileView from './components/ProfileView';
import BottomNav from './components/BottomNav';
import AppsMenu from './components/AppsMenu';

function AppInner() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState('rules');

  const [doneRules, setDoneRules] = useLocalStorage('fatburn_rules', []);
  const [waterCount, setWaterCount] = useLocalStorage('fatburn_water', 0);
  const [waterGoal, setWaterGoal] = useLocalStorage('fatburn_water_goal', 12);
  const [history, setHistory] = useLocalStorage('fatburn_history', {});
  const [streakCount, setStreakCount] = useLocalStorage('fatburn_streak', 1);
  const [weightLog, setWeightLog] = useLocalStorage('fatburn_weight_log', []);
  const [profile] = useLocalStorage('fatburn_profile', { name: '', goalWeight: '' });

  const [statsData, setStatsData] = useLocalStorage('fatburn_stats', {
    totalRulesEver: 0, maxRulesInDay: 0, waterGoalHit: 0,
    streak: 1, bmiChecked: false, timerUsed: false, chatUsed: false,
  });

  const toggleRule = useCallback((idx) => {
    setDoneRules(prev => {
      const wasIncluded = prev.includes(idx);
      if (!wasIncluded) playClick();
      return wasIncluded ? prev.filter(i => i !== idx) : [...prev, idx];
    });
  }, [setDoneRules]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setHistory(prev => ({ ...prev, [today]: { rules: doneRules.length, water: waterCount } }));
    setStatsData(prev => ({
      ...prev,
      totalRulesEver: Math.max(prev.totalRulesEver || 0, doneRules.length),
      maxRulesInDay: Math.max(prev.maxRulesInDay || 0, doneRules.length),
      waterGoalHit: waterCount >= waterGoal ? Math.max((prev.waterGoalHit || 0), 1) : (prev.waterGoalHit || 0),
      streak: streakCount,
    }));
  }, [doneRules, waterCount]);

  useEffect(() => {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 30; i++) {
      const key = d.toISOString().split('T')[0];
      const entry = history[key];
      if (entry && entry.rules >= 7) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    setStreakCount(Math.max(1, streak));
  }, [history]);

  const onChatUsed = useCallback(() => {
    setStatsData(prev => ({ ...prev, chatUsed: true }));
  }, [setStatsData]);

  useEffect(() => {
    if (activeTab === 'timer') setStatsData(prev => ({ ...prev, timerUsed: true }));
    if (activeTab === 'bmi') setStatsData(prev => ({ ...prev, bmiChecked: true }));
  }, [activeTab]);

  const stats = { ...statsData, streak: streakCount };

  return (
    <div className="app-wrap">
      <h1 className="sr-only">FatburnOS — দৈনিক Fat Burn রুটিন ট্র্যাকার</h1>
      <TopBar streakCount={streakCount} />

      {activeTab === 'rules' && <RulesView doneRules={doneRules} toggleRule={toggleRule} />}
      {activeTab === 'food' && <FoodView />}
      {activeTab === 'fooddiary' && <FoodDiary />}
      {activeTab === 'workout' && <WorkoutView />}
      {activeTab === 'wocomplete' && <WorkoutCompletion />}
      {activeTab === 'workoutbuilder' && <CustomWorkoutBuilder />}
      {activeTab === 'diet' && <DietView />}
      {activeTab === 'track' && <TrackView waterCount={waterCount} setWaterCount={setWaterCount} waterGoal={waterGoal} setWaterGoal={setWaterGoal} />}
      {activeTab === 'progress' && <ProgressChart history={history} />}
      {activeTab === 'weight' && <WeightTracker weightLog={weightLog} setWeightLog={setWeightLog} goalWeight={profile.goalWeight} />}
      {activeTab === 'measure' && <MeasurementTracker />}
      {activeTab === 'sleep' && <SleepTracker />}
      {activeTab === 'mood' && <MoodJournal />}
      {activeTab === 'deficit' && <CalorieDeficitCalc />}
      {activeTab === 'coach' && <AICoach onChatUsed={onChatUsed} />}
      {activeTab === 'timer' && <WorkoutTimer />}
      {activeTab === 'recipes' && <RecipeBook />}
      {activeTab === 'exguide' && <ExerciseGuide />}
      {activeTab === 'bmi' && <BMICalculator />}
      {activeTab === 'badges' && <BadgeSystem stats={stats} />}
      {activeTab === 'quotes' && <MotivationalQuote />}
      {activeTab === 'profile' && <ProfileView history={history} weightLog={weightLog} />}
      {activeTab === 'menu' && <AppsMenu setActiveTab={setActiveTab} />}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AppInner />
      </LangProvider>
    </ThemeProvider>
  );
}
