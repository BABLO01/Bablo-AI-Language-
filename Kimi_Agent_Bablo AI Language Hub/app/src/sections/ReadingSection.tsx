import { useState, useEffect } from 'react';
import { BookOpen, Lock, CheckCircle, Play, ChevronRight, Star, Trophy, Clock, Volume2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { beginnerLessons, intermediateLessons, advancedLessons } from '@/data/lessons';
import type { Lesson } from '@/types';

export function ReadingSection() {
  const { t, languageMode, completeLesson, userProgress } = useLanguage();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [showLessonDialog, setShowLessonDialog] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  // Load completed lessons from user progress
  useEffect(() => {
    const completed = new Set<string>();
    Object.entries(userProgress.lessonProgress).forEach(([id, progress]) => {
      if (progress.completed) completed.add(id);
    });
    setCompletedLessons(completed);
  }, [userProgress.lessonProgress]);

  const getLessonStatus = (lesson: Lesson) => {
    if (completedLessons.has(lesson.id)) return 'completed';
    if (lesson.isLocked) return 'locked';
    return 'available';
  };

  const startLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentContentIndex(0);
    setShowLessonDialog(true);
  };

  const handleNextContent = () => {
    if (selectedLesson && currentContentIndex < selectedLesson.content.length - 1) {
      setCurrentContentIndex((prev) => prev + 1);
    }
  };

  const handlePreviousContent = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex((prev) => prev - 1);
    }
  };

  const finishLesson = () => {
    if (selectedLesson) {
      const score = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
      completeLesson(selectedLesson.id, score);
      setCompletedLessons((prev) => new Set([...prev, selectedLesson.id]));
      setShowLessonDialog(false);
      setSelectedLesson(null);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const LessonCard = ({ lesson }: { lesson: Lesson }) => {
    const status = getLessonStatus(lesson);
    const isCompleted = status === 'completed';
    const isLocked = status === 'locked';

    return (
      <Card
        className={`lesson-card ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`}
      >
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className={`badge-${lesson.level}`}>
              {t(`level.${lesson.level}`)}
            </div>
            {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
            {isLocked && <Lock className="w-5 h-5 text-gray-400" />}
          </div>

          <h3 className="font-bold text-lg text-gray-800 mb-1">
            {languageMode === 'urdu' ? lesson.titleUrdu : lesson.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {languageMode === 'urdu' ? lesson.descriptionUrdu : lesson.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {lesson.content.length} parts
            </div>
            <div className="flex items-center gap-1">
              <Volume2 className="w-4 h-4" />
              {lesson.vocabulary.length} words
            </div>
          </div>

          <Button
            onClick={() => startLesson(lesson)}
            disabled={isLocked}
            className={`w-full ${
              isCompleted
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bablo-button-primary'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                {t('lesson.completed')}
              </>
            ) : isLocked ? (
              <>
                <Lock className="w-4 h-4 mr-2" />
                {t('lesson.locked')}
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                {t('lesson.start')}
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            {t('nav.reading')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Structured English Lessons
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Learn step by step with our carefully designed lessons. Start from the basics and progress to advanced topics.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
          <Card className="bablo-card text-center p-4">
            <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{completedLessons.size}</div>
            <div className="text-xs text-gray-500">Lessons Done</div>
          </Card>
          <Card className="bablo-card text-center p-4">
            <Star className="w-8 h-8 text-sky-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{userProgress.totalScore}</div>
            <div className="text-xs text-gray-500">Total Points</div>
          </Card>
          <Card className="bablo-card text-center p-4">
            <Clock className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{userProgress.currentStreak}</div>
            <div className="text-xs text-gray-500">Day Streak</div>
          </Card>
        </div>

        {/* Lessons Tabs */}
        <Tabs defaultValue="beginner" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="beginner" className="text-base">
              {t('level.beginner')}
            </TabsTrigger>
            <TabsTrigger value="intermediate" className="text-base">
              {t('level.intermediate')}
            </TabsTrigger>
            <TabsTrigger value="advanced" className="text-base">
              {t('level.advanced')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="beginner">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {beginnerLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="intermediate">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {intermediateLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advanced">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advancedLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Lesson Dialog */}
        <Dialog open={showLessonDialog} onOpenChange={setShowLessonDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedLesson && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">
                    {languageMode === 'urdu' ? selectedLesson.titleUrdu : selectedLesson.title}
                  </DialogTitle>
                </DialogHeader>

                <div className="mt-4">
                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-500 mb-2">
                      <span>Progress</span>
                      <span>
                        {currentContentIndex + 1} / {selectedLesson.content.length}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-500 to-teal-500 transition-all duration-300"
                        style={{
                          width: `${((currentContentIndex + 1) / selectedLesson.content.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-sky-50 rounded-xl p-6 mb-6">
                    {selectedLesson.content[currentContentIndex].type === 'dialogue' && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                          <img src="/bablo-mascot.png" alt="Bablo" className="w-8 h-8 object-contain" />
                        </div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-800 mb-2">
                            {selectedLesson.content[currentContentIndex].english}
                          </p>
                          {languageMode !== 'english' && (
                            <p className="text-gray-500 urdu-text">
                              {selectedLesson.content[currentContentIndex].urdu}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => speakText(selectedLesson.content[currentContentIndex].english)}
                          className="p-2 rounded-full bg-white hover:bg-gray-100 transition-colors"
                        >
                          <Volume2 className="w-5 h-5 text-sky-500" />
                        </button>
                      </div>
                    )}

                    {selectedLesson.content[currentContentIndex].type === 'explanation' && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <BookOpen className="w-5 h-5 text-sky-500" />
                          <span className="font-medium text-sky-700">Explanation</span>
                        </div>
                        <p className="text-gray-800 mb-2">
                          {selectedLesson.content[currentContentIndex].english}
                        </p>
                        {languageMode !== 'english' && (
                          <p className="text-gray-500 urdu-text">
                            {selectedLesson.content[currentContentIndex].urdu}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Vocabulary Section */}
                  {currentContentIndex === selectedLesson.content.length - 1 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Vocabulary from this lesson:</h4>
                      <div className="grid gap-3">
                        {selectedLesson.vocabulary.map((item) => (
                          <div key={item.id} className="bg-white border border-gray-100 rounded-lg p-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="font-medium text-gray-800">{item.word}</span>
                                <span className="text-gray-400 mx-2">•</span>
                                <span className="text-sky-600">{item.pronunciation}</span>
                              </div>
                              <button
                                onClick={() => speakText(item.word)}
                                className="p-1.5 rounded-full hover:bg-gray-100"
                              >
                                <Volume2 className="w-4 h-4 text-sky-500" />
                              </button>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{item.meaning}</p>
                            <p className="text-sm text-gray-500 italic mt-1">&quot;{item.example}&quot;</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={handlePreviousContent}
                      disabled={currentContentIndex === 0}
                    >
                      {t('button.back')}
                    </Button>

                    {currentContentIndex < selectedLesson.content.length - 1 ? (
                      <Button onClick={handleNextContent} className="bablo-button-primary">
                        {t('button.next')}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    ) : (
                      <Button onClick={finishLesson} className="bg-green-500 hover:bg-green-600">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete Lesson
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
