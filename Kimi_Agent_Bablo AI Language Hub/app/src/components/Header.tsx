import { useState } from 'react';
import { Menu, X, Globe, BookOpen, Mic, MessageCircle, LayoutDashboard, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { LanguageMode } from '@/types';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Header({ onNavigate, currentSection }: HeaderProps) {
  const { languageMode, setLanguageMode, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'nav.home', icon: BookOpen },
    { id: 'speaking', label: 'nav.speaking', icon: Mic },
    { id: 'reading', label: 'nav.reading', icon: BookOpen },
    { id: 'vocabulary', label: 'nav.vocabulary', icon: BookOpen },
    { id: 'conversation', label: 'nav.conversation', icon: MessageCircle },
    { id: 'dashboard', label: 'nav.dashboard', icon: LayoutDashboard },
    { id: 'about', label: 'nav.about', icon: Info },
  ];

  const handleLanguageChange = (mode: LanguageMode) => {
    setLanguageMode(mode);
  };

  const getLanguageLabel = (mode: LanguageMode) => {
    switch (mode) {
      case 'english':
        return 'EN';
      case 'english-urdu':
        return 'EN+UR';
      case 'urdu':
        return 'اردو';
      default:
        return 'EN';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-sky-100">
      <div className="bablo-container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group"
          >
            <div className="relative w-10 h-10">
              <img
                src="/bablo-mascot.png"
                alt="Bablo"
                className="w-full h-full object-contain group-hover:scale-110 transition-transform"
              />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">
              Bablo
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    currentSection === item.id
                      ? 'bg-sky-50 text-sky-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t(item.label)}</span>
                </button>
              );
            })}
          </nav>

          {/* Language Switcher & Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Language Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 border-sky-200 hover:bg-sky-50"
                >
                  <Globe className="w-4 h-4 text-sky-500" />
                  <span className="font-medium text-sky-600">
                    {getLanguageLabel(languageMode)}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  onClick={() => handleLanguageChange('english')}
                  className={languageMode === 'english' ? 'bg-sky-50' : ''}
                >
                  <span className="flex-1">{t('mode.english')}</span>
                  {languageMode === 'english' && (
                    <span className="text-sky-500">✓</span>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleLanguageChange('english-urdu')}
                  className={languageMode === 'english-urdu' ? 'bg-sky-50' : ''}
                >
                  <span className="flex-1">{t('mode.english-urdu')}</span>
                  {languageMode === 'english-urdu' && (
                    <span className="text-sky-500">✓</span>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleLanguageChange('urdu')}
                  className={languageMode === 'urdu' ? 'bg-sky-50' : ''}
                >
                  <span className="flex-1 urdu-text">{t('mode.urdu')}</span>
                  {languageMode === 'urdu' && (
                    <span className="text-sky-500">✓</span>
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-all duration-200 flex items-center gap-3 ${
                      currentSection === item.id
                        ? 'bg-sky-50 text-sky-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{t(item.label)}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
