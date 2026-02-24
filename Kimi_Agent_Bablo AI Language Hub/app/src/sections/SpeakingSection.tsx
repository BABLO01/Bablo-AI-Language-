import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, Sparkles, MessageSquare, RotateCcw, Settings, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { ConversationMessage, Correction } from '@/types';

export function SpeakingSection() {
  const { t, languageMode, voiceSpeed, setVoiceSpeed } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<ConversationMessage[]>([
    {
      id: '1',
      role: 'ai',
      text: t('ai.greeting'),
      timestamp: Date.now(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [showCorrections, setShowCorrections] = useState(false);
  const [currentCorrections, setCurrentCorrections] = useState<Correction[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      recognitionRef.current = new SpeechRecognitionAPI();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        handleUserMessage(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const handleUserMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ConversationMessage = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    // Simulate AI response with corrections
    setTimeout(() => {
      const corrections: Correction[] = [];
      let aiResponse = '';

      // Simple grammar check simulation
      if (text.toLowerCase().includes('i am go')) {
        corrections.push({
          original: 'I am go',
          corrected: 'I am going',
          explanation: 'Use present continuous for actions happening now',
          explanationUrdu: 'ابھی ہونے والے افعال کے لیے present continuous استعمال کریں',
        });
        aiResponse = 'Good try! Remember to say "I am going" instead of "I am go". Keep practicing!';
      } else if (text.toLowerCase().includes('he don\'t')) {
        corrections.push({
          original: 'He don\'t',
          corrected: 'He doesn\'t',
          explanation: 'Use "doesn\'t" for third person singular',
          explanationUrdu: 'تیسری شخص واحد کے لیے "doesn\'t" استعمال کریں',
        });
        aiResponse = 'Almost! For "he", "she", or "it", use "doesn\'t" instead of "don\'t".';
      } else {
        const responses = [
          'Great job! Your English is improving. Let\'s continue practicing.',
          'Excellent! You\'re speaking very well. Keep it up!',
          'Good effort! Try to speak a bit more slowly and clearly.',
          'Wonderful! You\'re making great progress. What else would you like to talk about?',
          'Nice work! Your pronunciation is getting better every day.',
        ];
        aiResponse = responses[Math.floor(Math.random() * responses.length)];
      }

      const aiMessage: ConversationMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: aiResponse,
        timestamp: Date.now(),
        corrections: corrections.length > 0 ? corrections : undefined,
      };

      setMessages((prev) => [...prev, aiMessage]);
      if (corrections.length > 0) {
        setCurrentCorrections(corrections);
        setShowCorrections(true);
      }

      // Speak the AI response
      speakText(aiResponse);
    }, 1000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = voiceSpeed;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const clearConversation = () => {
    setMessages([
      {
        id: '1',
        role: 'ai',
        text: t('ai.greeting'),
        timestamp: Date.now(),
      },
    ]);
    setCurrentCorrections([]);
    setShowCorrections(false);
  };

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Mic className="w-4 h-4" />
            {t('nav.speaking')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Practice Speaking with Bablo
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Have a conversation with our AI tutor. Speak naturally and get instant feedback on your pronunciation and grammar.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Chat Area */}
          <Card className="lg:col-span-2 bablo-card">
            <CardContent className="p-0">
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center">
                    <img src="/bablo-mascot.png" alt="Bablo" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Bablo AI</h3>
                    <div className="flex items-center gap-1 text-xs text-green-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Online
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="text-gray-500">
                        <Settings className="w-5 h-5" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Voice Settings</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Voice Speed: {voiceSpeed}x
                          </label>
                          <Slider
                            value={[voiceSpeed]}
                            onValueChange={([value]) => setVoiceSpeed(value)}
                            min={0.5}
                            max={2}
                            step={0.1}
                          />
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>Slow</span>
                            <span>Normal</span>
                            <span>Fast</span>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" size="icon" onClick={clearConversation} className="text-gray-500">
                    <RotateCcw className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'ai'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-gradient-to-r from-sky-500 to-teal-500 text-white'
                      }`}
                    >
                      {message.role === 'ai' && (
                        <div className="flex items-center gap-2 mb-1">
                          <img src="/bablo-mascot.png" alt="Bablo" className="w-5 h-5 object-contain" />
                          <span className="text-xs font-medium opacity-70">Bablo</span>
                        </div>
                      )}
                      <p>{message.text}</p>
                      {message.corrections && message.corrections.length > 0 && (
                        <button
                          onClick={() => {
                            setCurrentCorrections(message.corrections || []);
                            setShowCorrections(true);
                          }}
                          className="mt-2 text-xs flex items-center gap-1 text-yellow-300 hover:text-yellow-200"
                        >
                          <Sparkles className="w-3 h-3" />
                          View corrections
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleListening}
                    className={`microphone-button ${isListening ? 'listening' : ''}`}
                  >
                    {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                  </button>
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleUserMessage(inputText)}
                    placeholder={isListening ? t('ai.listening') : 'Type or speak your message...'}
                    className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                    disabled={isListening}
                  />
                  <Button
                    onClick={() => handleUserMessage(inputText)}
                    disabled={!inputText.trim() || isListening}
                    className="rounded-full w-12 h-12 bg-gradient-to-r from-sky-500 to-teal-500"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
                {isListening && (
                  <div className="flex justify-center mt-3">
                    <div className="speaking-wave">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Tips Card */}
            <Card className="bablo-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-500" />
                  Speaking Tips
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-sky-500">•</span>
                    Speak clearly and at a moderate pace
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-500">•</span>
                    Don&apos;t worry about mistakes - they help you learn!
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-500">•</span>
                    Try to use complete sentences
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-500">•</span>
                    Practice daily for best results
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Corrections Card */}
            {showCorrections && currentCorrections.length > 0 && (
              <Card className="bablo-card border-yellow-200 bg-yellow-50">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                    Corrections
                  </h3>
                  <div className="space-y-3">
                    {currentCorrections.map((correction, index) => (
                      <div key={index} className="bg-white rounded-lg p-3">
                        <div className="text-red-500 line-through text-sm">{correction.original}</div>
                        <div className="text-green-600 font-medium">{correction.corrected}</div>
                        <div className="text-xs text-gray-500 mt-1">{correction.explanation}</div>
                        {languageMode !== 'english' && (
                          <div className="text-xs text-gray-400 urdu-text mt-1">{correction.explanationUrdu}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Phrases */}
            <Card className="bablo-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-sky-500" />
                  Quick Phrases
                </h3>
                <div className="space-y-2">
                  {['Hello, how are you?', 'Can you repeat that?', 'I don\'t understand', 'Thank you for helping'].map((phrase) => (
                    <button
                      key={phrase}
                      onClick={() => handleUserMessage(phrase)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors flex items-center gap-2"
                    >
                      <Play className="w-3 h-3" />
                      {phrase}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
