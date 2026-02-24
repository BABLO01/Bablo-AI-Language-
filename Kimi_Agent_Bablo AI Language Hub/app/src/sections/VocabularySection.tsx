import { useState, useEffect } from 'react';
import { Volume2, Bookmark, BookmarkCheck, RotateCcw, Sparkles, Calendar, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dailyWords } from '@/data/lessons';

export function VocabularySection() {
  const { t, languageMode, userProgress, markWordAsLearned } = useLanguage();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [showMeaning, setShowMeaning] = useState(false);

  // Load learned words from user progress
  useEffect(() => {
    setLearnedWords(new Set(userProgress.vocabularyLearned));
  }, [userProgress.vocabularyLearned]);

  const currentWord = dailyWords[currentWordIndex];

  const speakWord = (text: string, rate: number = 0.8) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMarkAsLearned = () => {
    if (currentWord) {
      markWordAsLearned(currentWord.id);
      setLearnedWords((prev) => new Set([...prev, currentWord.id]));
    }
  };

  const handleNextWord = () => {
    if (currentWordIndex < dailyWords.length - 1) {
      setCurrentWordIndex((prev) => prev + 1);
      setShowMeaning(false);
    }
  };

  const handlePreviousWord = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex((prev) => prev - 1);
      setShowMeaning(false);
    }
  };

  const isLearned = currentWord ? learnedWords.has(currentWord.id) : false;

  const WordCard = ({ word, showActions = true }: { word: typeof dailyWords[0]; showActions?: boolean }) => (
    <Card className="bablo-card overflow-hidden">
      <CardContent className="p-0">
        {/* Word Header */}
        <div className="bg-gradient-to-r from-sky-500 to-teal-500 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
              {word.partOfSpeech}
            </span>
            <button
              onClick={() => speakWord(word.word)}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
          <h3 className="text-4xl font-bold mb-2">{word.word}</h3>
          <p className="text-sky-100 text-lg">/{word.pronunciation}/</p>
        </div>

        {/* Word Content */}
        <div className="p-6">
          {/* Meaning */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-500 mb-2">{t('vocab.meaning')}</h4>
            <p className="text-xl text-gray-800">
              {languageMode === 'urdu' ? (
                <span className="urdu-text">{word.meaning}</span>
              ) : (
                word.meaning
              )}
            </p>
          </div>

          {/* Example */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-500 mb-2">{t('vocab.example')}</h4>
            <div className="bg-sky-50 rounded-lg p-4">
              <p className="text-gray-700 italic mb-2">&quot;{word.example}&quot;</p>
              {languageMode !== 'english' && (
                <p className="text-gray-500 urdu-text text-sm">{word.exampleUrdu}</p>
              )}
            </div>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex gap-3">
              <Button
                onClick={() => speakWord(word.example, 0.9)}
                variant="outline"
                className="flex-1"
              >
                <Play className="w-4 h-4 mr-2" />
                {t('button.listen')}
              </Button>
              <Button
                onClick={handleMarkAsLearned}
                disabled={isLearned}
                className={`flex-1 ${isLearned ? 'bg-green-100 text-green-700' : 'bablo-button-primary'}`}
              >
                {isLearned ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 mr-2" />
                    Learned
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4 mr-2" />
                    Mark as Learned
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            {t('nav.vocabulary')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Build Your Vocabulary
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Learn new words every day with pronunciation, meanings, and examples. Expand your English vocabulary step by step.
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-sky-600">{learnedWords.size}</div>
            <div className="text-sm text-gray-500">Words Learned</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600">{dailyWords.length}</div>
            <div className="text-sm text-gray-500">Total Words</div>
          </div>
        </div>

        <Tabs defaultValue="daily" className="max-w-3xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="daily" className="text-base">
              <Calendar className="w-4 h-4 mr-2" />
              {t('vocab.dailyWords')}
            </TabsTrigger>
            <TabsTrigger value="practice" className="text-base">
              <RotateCcw className="w-4 h-4 mr-2" />
              Practice Mode
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily">
            {currentWord && (
              <div className="space-y-6">
                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePreviousWord}
                    disabled={currentWordIndex === 0}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <div className="text-sm text-gray-500">
                    Word {currentWordIndex + 1} of {dailyWords.length}
                  </div>
                  <Button
                    variant="outline"
                    onClick={handleNextWord}
                    disabled={currentWordIndex === dailyWords.length - 1}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                {/* Word Card */}
                <WordCard word={currentWord} />

                {/* Progress Dots */}
                <div className="flex justify-center gap-2">
                  {dailyWords.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentWordIndex(index);
                        setShowMeaning(false);
                      }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentWordIndex
                          ? 'w-6 bg-sky-500'
                          : learnedWords.has(dailyWords[index].id)
                          ? 'bg-green-400'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="practice">
            <div className="space-y-6">
              <Card className="bablo-card p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Practice Mode</h3>
                  <p className="text-gray-600">
                    Test your memory! Try to remember the meaning before revealing it.
                  </p>
                </div>

                {currentWord && (
                  <div className="space-y-6">
                    {/* Practice Card */}
                    <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-8 text-white text-center">
                      <h4 className="text-4xl font-bold mb-4">{currentWord.word}</h4>
                      <p className="text-purple-200 mb-6">/{currentWord.pronunciation}/</p>
                      <button
                        onClick={() => speakWord(currentWord.word)}
                        className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                      >
                        <Volume2 className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Reveal Button */}
                    {!showMeaning ? (
                      <Button
                        onClick={() => setShowMeaning(true)}
                        className="w-full py-6 text-lg bg-gradient-to-r from-violet-500 to-purple-600"
                      >
                        <Sparkles className="w-5 h-5 mr-2" />
                        Reveal Meaning
                      </Button>
                    ) : (
                      <div className="bg-white rounded-xl p-6 border-2 border-violet-100">
                        <h5 className="font-semibold text-gray-700 mb-2">Meaning:</h5>
                        <p className="text-xl text-gray-800 mb-4">
                          {languageMode === 'urdu' ? (
                            <span className="urdu-text">{currentWord.meaning}</span>
                          ) : (
                            currentWord.meaning
                          )}
                        </p>
                        <div className="bg-violet-50 rounded-lg p-4">
                          <p className="text-gray-700 italic">&quot;{currentWord.example}&quot;</p>
                        </div>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={handlePreviousWord}
                        disabled={currentWordIndex === 0}
                        className="flex-1"
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button
                        onClick={() => {
                          handleNextWord();
                          setShowMeaning(false);
                        }}
                        disabled={currentWordIndex === dailyWords.length - 1}
                        className="flex-1 bablo-button-primary"
                      >
                        Next Word
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* All Words Grid */}
        <div className="mt-12">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">All Vocabulary Words</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyWords.map((word) => (
              <Card
                key={word.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  learnedWords.has(word.id) ? 'border-green-200 bg-green-50' : ''
                }`}
                onClick={() => {
                  setCurrentWordIndex(dailyWords.findIndex((w) => w.id === word.id));
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">{word.word}</h4>
                      <p className="text-sm text-gray-500">{word.meaning}</p>
                    </div>
                    {learnedWords.has(word.id) && (
                      <BookmarkCheck className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
