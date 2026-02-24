import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { SpeakingSection } from '@/sections/SpeakingSection';
import { ReadingSection } from '@/sections/ReadingSection';
import { VocabularySection } from '@/sections/VocabularySection';
import { ConversationSection } from '@/sections/ConversationSection';
import { DashboardSection } from '@/sections/DashboardSection';
import { AboutSection } from '@/sections/AboutSection';
import { Toaster } from '@/components/ui/sonner';

function AppContent() {
  const { currentSection, setCurrentSection } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <HeroSection onNavigate={handleNavigate} />;
      case 'speaking':
        return <SpeakingSection />;
      case 'reading':
        return <ReadingSection />;
      case 'vocabulary':
        return <VocabularySection />;
      case 'conversation':
        return <ConversationSection />;
      case 'dashboard':
        return <DashboardSection />;
      case 'about':
        return <AboutSection />;
      default:
        return <HeroSection onNavigate={handleNavigate} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-teal-50">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 floating-animation">
            <img src="/bablo-mascot.png" alt="Bablo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Bablo</h2>
          <p className="text-gray-500">Loading your AI English tutor...</p>
          <div className="mt-4 flex justify-center gap-1">
            <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-50/50 to-teal-50/50">
      <Header onNavigate={handleNavigate} currentSection={currentSection} />
      <main className="flex-1">
        {renderSection()}
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
