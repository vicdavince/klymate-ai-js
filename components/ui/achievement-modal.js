import { useState } from "react";
import { Trophy, Medal, Star, Flame, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AchievementModal({ isOpen, onClose, achievements, streakData }) {
  const [selectedTab, setSelectedTab] = useState('unlocked');

  if (!isOpen) return null;

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const nextAchievements = getNextAchievements(streakData);

  function getNextAchievements(data) {
    const next = [];
    const current = data.currentStreak;
    const total = data.totalActiveDays;

    // Next streak milestones
    const streakMilestones = [7, 14, 30, 50, 100, 365];
    const nextStreak = streakMilestones.find(m => m > current);
    if (nextStreak) {
      next.push({
        days: nextStreak,
        title: getStreakTitle(nextStreak),
        description: `${nextStreak}-day streak`,
        type: 'streak',
        progress: current,
        target: nextStreak,
        unlocked: false
      });
    }

    // Next total milestones
    const totalMilestones = [10, 25, 50, 100];
    const nextTotal = totalMilestones.find(m => m > total);
    if (nextTotal) {
      next.push({
        days: nextTotal,
        title: getTotalTitle(nextTotal),
        description: `${nextTotal} total active days`,
        type: 'total',
        progress: total,
        target: nextTotal,
        unlocked: false
      });
    }

    return next;
  }

  function getStreakTitle(days) {
    const titles = {
      7: 'Week Warrior',
      14: 'Fortnight Fighter',
      30: 'Monthly Master',
      50: 'Halfway Hero',
      100: 'Century Crusher',
      365: 'Yearly Champion'
    };
    return titles[days] || 'Streak Master';
  }

  function getTotalTitle(days) {
    const titles = {
      10: 'Getting Started',
      25: 'Consistent User',
      50: 'Dedicated Member',
      100: 'Climate Champion'
    };
    return titles[days] || 'Activity Master';
  }

  const getAchievementIcon = (type, unlocked) => {
    const iconClass = unlocked 
      ? "text-yellow-500" 
      : "text-gray-400";
    
    if (type === 'streak') return <Flame className={iconClass} size={24} />;
    if (type === 'total') return <Calendar className={iconClass} size={24} />;
    return <Star className={iconClass} size={24} />;
  };

  const calculateProgress = (progress, target) => {
    return Math.min((progress / target) * 100, 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-carbon-green-500 to-carbon-blue-500 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Trophy size={28} />
              <div>
                <h2 className="text-2xl font-bold">Achievements</h2>
                <p className="text-green-100">Track your climate journey milestones</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20 h-10 w-10 p-0"
            >
              <X size={20} />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setSelectedTab('unlocked')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                selectedTab === 'unlocked'
                  ? 'border-carbon-green-500 text-carbon-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Unlocked ({unlockedAchievements.length})
            </button>
            <button
              onClick={() => setSelectedTab('next')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                selectedTab === 'next'
                  ? 'border-carbon-green-500 text-carbon-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Next Goals ({nextAchievements.length})
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {selectedTab === 'unlocked' && (
            <div className="space-y-4">
              {unlockedAchievements.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Trophy className="mx-auto mb-4 text-gray-300" size={48} />
                  <p>No achievements unlocked yet.</p>
                  <p className="text-sm">Start your daily activities to earn your first achievement!</p>
                </div>
              ) : (
                unlockedAchievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl"
                  >
                    <div className="flex-shrink-0 p-3 bg-white rounded-full shadow-sm">
                      {getAchievementIcon(achievement.type, true)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                      {achievement.current && (
                        <div className="flex items-center mt-1">
                          <Medal className="text-yellow-500 mr-1" size={14} />
                          <span className="text-xs text-yellow-600 font-medium">Currently Active</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-shrink-0">
                      <div className="text-2xl">🏆</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {selectedTab === 'next' && (
            <div className="space-y-4">
              {nextAchievements.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Star className="mx-auto mb-4 text-gray-300" size={48} />
                  <p>You've unlocked all available achievements!</p>
                  <p className="text-sm">Keep being active to maintain your streaks.</p>
                </div>
              ) : (
                nextAchievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 bg-gray-50 border border-gray-200 rounded-xl"
                  >
                    <div className="flex-shrink-0 p-3 bg-white rounded-full shadow-sm">
                      {getAchievementIcon(achievement.type, false)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-gray-900 font-medium">
                            {achievement.progress} / {achievement.target}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-carbon-green-500 to-carbon-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${calculateProgress(achievement.progress, achievement.target)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Flame className="text-carbon-green-500" size={16} />
                <span>Current: {streakData.currentStreak} days</span>
              </div>
              <div className="flex items-center space-x-1">
                <Trophy className="text-yellow-500" size={16} />
                <span>Best: {streakData.longestStreak} days</span>
              </div>
            </div>
            <div className="text-right">
              <span>Total active days: {streakData.totalActiveDays}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}