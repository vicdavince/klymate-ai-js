import { Flame, Trophy, Calendar, Target } from "lucide-react";

export default function StreakStats({ streakData, className = "" }) {
  const { currentStreak, longestStreak, totalActiveDays } = streakData;

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 ${className}`}>
      {/* Current Streak */}
      <div className="bg-gradient-to-br from-carbon-green-50 to-carbon-green-100 p-4 rounded-xl border border-carbon-green-200">
        <div className="flex items-center justify-between mb-2">
          <div className="p-2 bg-carbon-green-500 rounded-lg">
            <Flame className="text-white" size={20} />
          </div>
          <span className="text-2xl font-bold text-carbon-green-600">
            {currentStreak}
          </span>
        </div>
        <div className="text-sm font-medium text-carbon-green-700">
          Current Streak
        </div>
        <div className="text-xs text-carbon-green-600">
          {currentStreak === 1 ? 'day' : 'days'} active
        </div>
      </div>

      {/* Longest Streak */}
      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-xl border border-yellow-200">
        <div className="flex items-center justify-between mb-2">
          <div className="p-2 bg-yellow-500 rounded-lg">
            <Trophy className="text-white" size={20} />
          </div>
          <span className="text-2xl font-bold text-yellow-600">
            {longestStreak}
          </span>
        </div>
        <div className="text-sm font-medium text-yellow-700">
          Best Streak
        </div>
        <div className="text-xs text-yellow-600">
          personal record
        </div>
      </div>

      {/* Total Active Days */}
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
        <div className="flex items-center justify-between mb-2">
          <div className="p-2 bg-purple-500 rounded-lg">
            <Calendar className="text-white" size={20} />
          </div>
          <span className="text-2xl font-bold text-purple-600">
            {totalActiveDays}
          </span>
        </div>
        <div className="text-sm font-medium text-purple-700">
          Total Days
        </div>
        <div className="text-xs text-purple-600">
          lifetime active
        </div>
      </div>
    </div>
  );
}