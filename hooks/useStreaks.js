import { useState, useEffect, useCallback } from 'react';

// Streaks hook for managing user engagement tracking
export const useStreaks = () => {
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    totalActiveDays: 0,
    streakHistory: [], // Array of active dates
    isActive: false
  });

  const [loading, setLoading] = useState(true);

  // Load streak data from localStorage on mount
  useEffect(() => {
    const loadStreakData = () => {
      try {
        const stored = localStorage.getItem('klymate-streaks');
        if (stored) {
          const parsed = JSON.parse(stored);
          // Convert date strings back to Date objects
          if (parsed.lastActiveDate) {
            parsed.lastActiveDate = new Date(parsed.lastActiveDate);
          }
          if (parsed.streakHistory) {
            parsed.streakHistory = parsed.streakHistory.map(date => new Date(date));
          }
          setStreakData(parsed);
        }
      } catch (error) {
        console.error('Error loading streak data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStreakData();
  }, []);

  // Save streak data to localStorage
  const saveStreakData = useCallback((data) => {
    try {
      localStorage.setItem('klymate-streaks', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving streak data:', error);
    }
  }, []);

  // Check if two dates are the same day
  const isSameDay = useCallback((date1, date2) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  }, []);

  // Check if date is yesterday
  const isYesterday = useCallback((date) => {
    if (!date) return false;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameDay(date, yesterday);
  }, [isSameDay]);

  // Check if user is active today
  const isActiveToday = useCallback(() => {
    const today = new Date();
    return streakData.streakHistory.some(date => isSameDay(date, today));
  }, [streakData.streakHistory, isSameDay]);

  // Record daily activity
  const recordActivity = useCallback((activityType = 'general') => {
    const today = new Date();
    
    // Don't record if already active today
    if (isActiveToday()) {
      return streakData;
    }

    const newStreakHistory = [...streakData.streakHistory, today];
    let newCurrentStreak = 1;

    // Calculate current streak
    if (streakData.lastActiveDate) {
      if (isYesterday(streakData.lastActiveDate)) {
        // Continue streak
        newCurrentStreak = streakData.currentStreak + 1;
      } else if (!isSameDay(streakData.lastActiveDate, today)) {
        // Streak broken, start new one
        newCurrentStreak = 1;
      } else {
        // Same day, maintain current streak
        newCurrentStreak = streakData.currentStreak;
      }
    }

    const newLongestStreak = Math.max(streakData.longestStreak, newCurrentStreak);

    const newStreakData = {
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
      lastActiveDate: today,
      totalActiveDays: streakData.totalActiveDays + 1,
      streakHistory: newStreakHistory,
      isActive: true
    };

    setStreakData(newStreakData);
    saveStreakData(newStreakData);
    
    return newStreakData;
  }, [streakData, isActiveToday, isYesterday, isSameDay, saveStreakData]);

  // Get streak status for today
  const getStreakStatus = useCallback(() => {
    const today = new Date();
    const isActivatedToday = isActiveToday();
    
    let status = 'inactive';
    let message = 'Start your daily activity to begin a streak!';
    
    if (isActivatedToday) {
      status = 'active';
      message = `Great! You're active today. Current streak: ${streakData.currentStreak} days`;
    } else if (streakData.lastActiveDate && isYesterday(streakData.lastActiveDate)) {
      status = 'at-risk';
      message = `Don't break your ${streakData.currentStreak}-day streak! Be active today.`;
    } else if (streakData.currentStreak > 0) {
      status = 'broken';
      message = 'Your streak was broken. Start a new one today!';
    }

    return {
      status,
      message,
      isActiveToday: isActivatedToday,
      daysUntilMilestone: getDaysUntilMilestone()
    };
  }, [streakData, isActiveToday, isYesterday]);

  // Get days until next milestone
  const getDaysUntilMilestone = useCallback(() => {
    const milestones = [7, 14, 30, 50, 100, 365];
    const current = streakData.currentStreak;
    
    for (let milestone of milestones) {
      if (current < milestone) {
        return milestone - current;
      }
    }
    
    // If past all milestones, show next 100-day increment
    const nextHundred = Math.ceil((current + 1) / 100) * 100;
    return nextHundred - current;
  }, [streakData.currentStreak]);

  // Get streak achievements
  const getAchievements = useCallback(() => {
    const achievements = [];
    const current = streakData.currentStreak;
    const longest = streakData.longestStreak;
    
    // Streak achievements
    const streakMilestones = [
      { days: 7, title: 'Week Warrior', description: '7-day streak' },
      { days: 14, title: 'Fortnight Fighter', description: '14-day streak' },
      { days: 30, title: 'Monthly Master', description: '30-day streak' },
      { days: 50, title: 'Halfway Hero', description: '50-day streak' },
      { days: 100, title: 'Century Crusher', description: '100-day streak' },
      { days: 365, title: 'Yearly Champion', description: '365-day streak' }
    ];
    
    streakMilestones.forEach(milestone => {
      if (longest >= milestone.days) {
        achievements.push({
          ...milestone,
          type: 'streak',
          unlocked: true,
          current: current >= milestone.days
        });
      }
    });
    
    // Total activity achievements
    const total = streakData.totalActiveDays;
    const activityMilestones = [
      { days: 10, title: 'Getting Started', description: '10 total active days' },
      { days: 25, title: 'Consistent User', description: '25 total active days' },
      { days: 50, title: 'Dedicated Member', description: '50 total active days' },
      { days: 100, title: 'Climate Champion', description: '100 total active days' }
    ];
    
    activityMilestones.forEach(milestone => {
      if (total >= milestone.days) {
        achievements.push({
          ...milestone,
          type: 'total',
          unlocked: true,
          current: true
        });
      }
    });
    
    return achievements;
  }, [streakData]);

  return {
    streakData,
    loading,
    recordActivity,
    getStreakStatus,
    getAchievements,
    isActiveToday: isActiveToday(),
    getDaysUntilMilestone
  };
};