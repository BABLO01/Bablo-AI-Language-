import { Mic, BookOpen, Languages, MessageCircle, Sparkles, Star, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { t, userProgress } = useLanguage();

  const mainOptions = [
    {
      id: 'speaking',
      title: 'option.speaking.title',
      description: 'option.speaking.desc',
      icon: Mic,
      color: 'from-rose-400 to-orange-400',
      bgColor: 'bg-rose-50',
      iconColor: 'text-rose-500',
    },
    {
      id: 'reading',
      title: 'option.reading.title',
      description: 'option.reading.desc',
      icon: BookOpen,
      color: 'from-sky-400 to-blue-500',
      bgColor: 'bg-sky-50',
      iconColor: 'text-sky-500',
    },
    {
      id: 'vocabulary',
      title: 'option.vocabulary.title',
      description: 'option.vocabulary.desc',
      icon: Languages,
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-500',
    },
    {
      id: 'conversation',
      title: 'option.conversation.title',
      description: 'option.conversation.desc',
      icon: MessageCircle,
      color: 'from-violet-400 to-purple-500',
      bgColor: 'bg-violet-50',
      iconColor: 'text-violet-500',
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bablo-gradient-soft opacity-50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="bablo-container relative z-10">
        {/* Hero Content */}
        <div className="pt-12 pb-8 text-center">
          {/* Mascot */}
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 mx-auto floating-animation">
              <img
                src="/bablo-mascot.png"
                alt="Bablo"
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
            <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              AI
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
              {t('hero.title')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {t('hero.subtitle')}
          </p>

          {/* Quick Stats */}
          <div className="flex justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>{userProgress.totalLessonsCompleted} {t('progress.lessonsCompleted')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span>{userProgress.currentStreak} {t('progress.days')} {t('progress.currentStreak')}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Button
              onClick={() => onNavigate('reading')}
              className="bablo-button-primary text-lg px-8 py-6"
            >
              {t('hero.startLearning')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={() => onNavigate('speaking')}
              variant="outline"
              className="bablo-button-secondary text-lg px-8 py-6"
            >
              <Mic className="w-5 h-5 mr-2" />
              {t('hero.exploreLessons')}
            </Button>
          </div>
        </div>

        {/* 4 Main Options Grid */}
        <div className="pb-16">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
            What would you like to practice today?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  onClick={() => onNavigate(option.id)}
                  className={`group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${option.bgColor} border border-transparent hover:border-opacity-50`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Gradient Overlay on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl ${option.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${option.iconColor}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-gray-900">
                    {t(option.title)}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {t(option.description)}
                  </p>

                  {/* Arrow */}
                  <div className={`flex items-center text-sm font-medium ${option.iconColor} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    <span>Start Now</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
