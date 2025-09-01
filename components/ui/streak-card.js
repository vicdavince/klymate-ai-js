import { Flame, Target, Trophy, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StreakCard({ 
  currentStreak, 
  longestStreak, 
  status, 
  message, 
  isActiveToday, 
  onRecordActivity,
  daysUntilMilestone 
}) {
  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return {
          bg: 'bg-carbon-green-100',
          icon: 'text-carbon-green-500',
          border: 'border-carbon-green-200'
        };
      case 'at-risk':
        return {
          bg: 'bg-yellow-100',
          icon: 'text-yellow-500',
          border: 'border-yellow-200'
        };
      case 'broken':
        return {
          bg: 'bg-red-100',
          icon: 'text-red-500',
          border: 'border-red-200'
        };
      default:
        return {
          bg: 'bg-gray-100',
          icon: 'text-gray-500',
          border: 'border-gray-200'
        };
    }
  };

  const colors = getStatusColor();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-full ${colors.bg} ${colors.border} border`}>
            <Flame className={`${colors.icon}`} size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Daily Streak</h3>
            <p className="text-sm text-gray-600">Keep your momentum going!</p>
          </div>
        </div>
      </div>

      {/* Current Streak */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center p-4 bg-gradient-to-br from-carbon-green-50 to-carbon-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-carbon-green-600 mb-1">
            {currentStreak}
          </div>
          <div className="text-sm text-gray-600 flex items-center justify-center">
            <Flame className="mr-1" size={14} />
            Current Streak
          </div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600 mb-1">
            {longestStreak}
          </div>
          <div className="text-sm text-gray-600 flex items-center justify-center">
            <Trophy className="mr-1" size={14} />
            Best Streak
          </div>
        </div>
      </div>

      {/* Status Message */}
      <div className={`p-3 rounded-lg border ${colors.bg} ${colors.border} mb-4`}>
        <p className="text-sm text-gray-700">{message}</p>
      </div>

      {/* Next Milestone */}
      {daysUntilMilestone > 0 && (
        <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="text-purple-500" size={16} />
              <span className="text-sm font-medium text-purple-700">
                Next milestone in {daysUntilMilestone} days
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      {!isActiveToday && (
        <Button
          onClick={onRecordActivity}
          className="w-full bg-gradient-to-r from-carbon-green-500 to-carbon-blue-500 text-white hover:from-carbon-green-600 hover:to-carbon-blue-600 transition-all duration-300"
        >
          <Calendar className="mr-2" size={18} />
          Mark Today Active
        </Button>
      )}

      {isActiveToday && (
        <div className="text-center p-3 bg-carbon-green-50 border border-carbon-green-200 rounded-lg">
          <div className="flex items-center justify-center space-x-2 text-carbon-green-600">
            <Flame size={18} />
            <span className="font-medium">You're active today!</span>
          </div>
        </div>
      )}
    </div>
  );
}