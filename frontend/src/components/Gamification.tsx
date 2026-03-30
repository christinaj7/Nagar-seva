import React from 'react';
import { User } from '../types';
import { Trophy, Star, Award, TrendingUp, Target, Users } from 'lucide-react';

interface GamificationProps {
  user: User;
  leaderboard?: User[];
}

const Gamification: React.FC<GamificationProps> = ({ user, leaderboard = [] }) => {
  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case 'First Report': return '🎯';
      case 'Active Citizen': return '⭐';
      case 'Problem Solver': return '🔧';
      case 'Community Champion': return '👑';
      default: return '🏆';
    }
  };

  const getNextLevel = (points: number) => {
    if (points < 100) return { level: 'Bronze', next: 100, progress: points };
    if (points < 300) return { level: 'Silver', next: 300, progress: points - 100 };
    if (points < 600) return { level: 'Gold', next: 600, progress: points - 300 };
    if (points < 1000) return { level: 'Platinum', next: 1000, progress: points - 600 };
    return { level: 'Diamond', next: 1000, progress: points - 1000 };
  };

  const currentLevel = getNextLevel(user.points);
  const levelProgress = (currentLevel.progress / (currentLevel.next - (currentLevel.level === 'Diamond' ? 0 : currentLevel.level === 'Platinum' ? 600 : currentLevel.level === 'Gold' ? 300 : currentLevel.level === 'Silver' ? 100 : 0))) * 100;

  return (
    <div className="space-y-6">
      {/* User Stats Card */}
      <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-primary-100">Active Citizen</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{user.points}</div>
            <div className="text-sm text-primary-100">Points</div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">{currentLevel.level} Level</span>
            <span className="text-sm">{user.points} / {currentLevel.next}</span>
          </div>
          <div className="w-full bg-primary-700 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${Math.min(levelProgress, 100)}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <Target className="w-6 h-6 mx-auto mb-1" />
            <div className="text-lg font-semibold">{user.reports}</div>
            <div className="text-xs text-primary-100">Reports</div>
          </div>
          <div className="text-center">
            <Award className="w-6 h-6 mx-auto mb-1" />
            <div className="text-lg font-semibold">{user.badges.length}</div>
            <div className="text-xs text-primary-100">Badges</div>
          </div>
          <div className="text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-1" />
            <div className="text-lg font-semibold">#{leaderboard.findIndex(u => u.id === user.id) + 1}</div>
            <div className="text-xs text-primary-100">Rank</div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          Your Badges
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {user.badges.map((badge, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
            >
              <span className="text-2xl">{getBadgeIcon(badge)}</span>
              <div>
                <div className="font-medium text-sm">{badge}</div>
                <div className="text-xs text-gray-600">Achievement unlocked</div>
              </div>
            </div>
          ))}
          {user.badges.length === 0 && (
            <div className="col-span-2 text-center py-8 text-gray-500">
              <Award className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No badges yet. Start reporting issues to earn your first badge!</p>
            </div>
          )}
        </div>
      </div>

      {/* Leaderboard */}
      {leaderboard.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-500" />
            Community Leaderboard
          </h3>
          <div className="space-y-3">
            {leaderboard.slice(0, 5).map((leader, index) => {
              const isCurrentUser = leader.id === user.id;
              const rankIcon = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`;
              
              return (
                <div 
                  key={leader.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    isCurrentUser 
                      ? 'bg-primary-50 border border-primary-200' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  } transition-colors duration-200`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold">{rankIcon}</span>
                    <div>
                      <div className="font-medium">
                        {leader.name}
                        {isCurrentUser && (
                          <span className="ml-2 text-xs bg-primary-500 text-white px-2 py-1 rounded-full">You</span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">{leader.reports} reports</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary-600">{leader.points}</div>
                    <div className="text-xs text-gray-600">points</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gamification;
