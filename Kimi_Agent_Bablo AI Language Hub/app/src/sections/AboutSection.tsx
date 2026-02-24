import { Heart, Code, GraduationCap, Globe, Sparkles, Target, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

export function AboutSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: GraduationCap,
      title: 'Structured Learning',
      description: 'Carefully designed lessons from beginner to advanced levels',
      color: 'from-sky-400 to-blue-500',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered',
      description: 'Smart conversations and instant feedback with AI technology',
      color: 'from-violet-400 to-purple-500',
    },
    {
      icon: Globe,
      title: 'Urdu Support',
      description: 'Full Urdu translations and explanations for easy learning',
      color: 'from-emerald-400 to-teal-500',
    },
    {
      icon: Users,
      title: 'Role-Play Practice',
      description: 'Real-life scenario conversations to build confidence',
      color: 'from-rose-400 to-orange-500',
    },
  ];

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            {t('nav.about')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('about.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t('about.description')}
          </p>
        </div>

        {/* Mascot Section */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-40 h-40 floating-animation">
              <img
                src="/bablo-mascot.png"
                alt="Bablo"
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg">
              <span className="text-sky-600 font-bold">Bablo</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="bablo-card group hover:shadow-xl transition-all">
                <CardContent className="p-6 text-center">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bablo-card">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{t('about.mission')}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('about.missionText')}
              </p>
            </CardContent>
          </Card>

          <Card className="bablo-card">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-400 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{t('about.creator')}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('about.creatorText')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Creator Credit */}
        <Card className="bablo-card bg-gradient-to-r from-sky-500 to-teal-500 text-white">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
              <Code className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Created with ❤️ by</h3>
            <p className="text-3xl font-bold mb-4">Muhammad Usman</p>
            <p className="text-sky-100 max-w-xl mx-auto">
              A passionate educator and developer dedicated to making English learning 
              accessible to everyone through innovative technology.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <div className="px-4 py-2 bg-white/20 rounded-full text-sm">
                🎓 Educator
              </div>
              <div className="px-4 py-2 bg-white/20 rounded-full text-sm">
                💻 Developer
              </div>
              <div className="px-4 py-2 bg-white/20 rounded-full text-sm">
                🌟 Innovator
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-sky-600">30+</div>
            <div className="text-sm text-gray-500">Lessons</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-emerald-600">3</div>
            <div className="text-sm text-gray-500">Difficulty Levels</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-violet-600">8</div>
            <div className="text-sm text-gray-500">Role-Play Scenarios</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-orange-600">∞</div>
            <div className="text-sm text-gray-500">AI Conversations</div>
          </div>
        </div>
      </div>
    </section>
  );
}
