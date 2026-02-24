import { Trophy, Star, Flame, BookOpen, Target, TrendingUp, Calendar, Award, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function DashboardSection() {
  const { t, userProgress } = useLanguage();

  const stats = [
    {
      icon: BookOpen,
      label: 'Lessons Completed',
      value: userProgress.totalLessonsCompleted,
      color: 'text-sky-500',
      bgColor: 'bg-sky-50',
    },
    {
      icon: Star,
      label: 'Total Score',
      value: userProgress.totalScore,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Flame,
      label: 'Current Streak',
      value: `${userProgress.currentStreak} days`,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Trophy,
      label: 'Longest Streak',
      value: `${userProgress.longestStreak} days`,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
  ];

  const badges = [
    { id: 'firstLesson', name: 'First Step', nameUrdu: 'پہلا قدم', icon: '👣', condition: userProgress.totalLessonsCompleted >= 1, earned: userProgress.totalLessonsCompleted >= 1 },
    { id: 'streak7', name: 'Week Warrior', nameUrdu: 'ہفتہ وار جنگجو', icon: '🔥', condition: userProgress.currentStreak >= 7, earned: userProgress.currentStreak >= 7 },
    { id: 'streak30', name: 'Monthly Master', nameUrdu: 'ماہانہ ماسٹر', icon: '⭐', condition: userProgress.currentStreak >= 30, earned: userProgress.currentStreak >= 30 },
    { id: 'vocab50', name: 'Word Wizard', nameUrdu: 'لفظ جادوگر', icon: '📚', condition: userProgress.vocabularyLearned.length >= 5, earned: userProgress.vocabularyLearned.length >= 5 },
    { id: 'speakingPro', name: 'Speaking Pro', nameUrdu: 'Speaking ماہر', icon: '🎤', condition: userProgress.totalLessonsCompleted >= 10, earned: userProgress.totalLessonsCompleted >= 10 },
    { id: 'perfectScore', name: 'Perfect Score', nameUrdu: 'کامل اسکور', icon: '💯', condition: userProgress.totalScore >= 500, earned: userProgress.totalScore >= 500 },
  ];

  const weeklyProgress = [
    { day: 'Mon', completed: true },
    { day: 'Tue', completed: true },
    { day: 'Wed', completed: true },
    { day: 'Thu', completed: false },
    { day: 'Fri', completed: true },
    { day: 'Sat', completed: true },
    { day: 'Sun', completed: false },
  ];

  const earnedBadges = badges.filter((b) => b.earned);
  const progressPercentage = Math.min((userProgress.totalLessonsCompleted / 30) * 100, 100);

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            {t('nav.dashboard')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Your Learning Progress
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Track your achievements, streaks, and see how far you&apos;ve come in your English learning journey.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="bablo-card">
                <CardContent className="p-5">
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center mb-3`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Progress */}
            <Card className="bablo-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Overall Progress</h3>
                    <p className="text-sm text-gray-500">Keep learning to reach your goals!</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-sky-500 to-teal-500 flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Course Completion</span>
                    <span className="font-medium text-sky-600">{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-4">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span>{userProgress.totalLessonsCompleted} of 30 lessons completed</span>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card className="bablo-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-sky-500" />
                    Weekly Activity
                  </h3>
                  <span className="text-sm text-gray-500">This Week</span>
                </div>
                <div className="flex justify-between items-end">
                  {weeklyProgress.map((day) => (
                    <div key={day.day} className="flex flex-col items-center">
                      <div
                        className={`w-10 rounded-t-lg transition-all duration-300 ${
                          day.completed ? 'bg-gradient-to-t from-sky-500 to-teal-400' : 'bg-gray-100'
                        }`}
                        style={{ height: day.completed ? '80px' : '30px' }}
                      />
                      <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next Goals */}
            <Card className="bablo-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  Next Goals
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Complete 5 more lessons</span>
                      <span className="text-sky-600 font-medium">
                        {Math.min(userProgress.totalLessonsCompleted, 5)}/5
                      </span>
                    </div>
                    <Progress value={(userProgress.totalLessonsCompleted / 5) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Maintain 7-day streak</span>
                      <span className="text-sky-600 font-medium">
                        {Math.min(userProgress.currentStreak, 7)}/7
                      </span>
                    </div>
                    <Progress value={(userProgress.currentStreak / 7) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Learn 10 new words</span>
                      <span className="text-sky-600 font-medium">
                        {Math.min(userProgress.vocabularyLearned.length, 10)}/10
                      </span>
                    </div>
                    <Progress value={(userProgress.vocabularyLearned.length / 10) * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Badges Section */}
          <div>
            <Card className="bablo-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-500" />
                    Your Badges
                  </h3>
                  <span className="text-sm text-sky-600 font-medium">
                    {earnedBadges.length}/{badges.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {badges.map((badge) => (
                    <div
                      key={badge.id}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                        badge.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 opacity-60'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${
                          badge.earned ? 'bg-yellow-100' : 'bg-gray-200'
                        }`}
                      >
                        {badge.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800">{badge.name}</h4>
                        <p className="text-xs text-gray-500">{badge.nameUrdu}</p>
                      </div>
                      {badge.earned && (
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {earnedBadges.length === 0 && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                      <Award className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">Complete lessons to earn badges!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
