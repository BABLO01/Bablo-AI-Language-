import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Utensils, Briefcase, Stethoscope, ShoppingBag, Hotel, Users, HelpCircle, Mic, Send, Star, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { roleplayScenarios } from '@/data/lessons';
import type { ConversationMessage, RoleplayScenario } from '@/types';

const iconMap: Record<string, React.ElementType> = {
  Utensils,
  Briefcase,
  Stethoscope,
  ShoppingBag,
  Hotel,
  Users,
  HelpCircle,
  MessageCircle,
};

export function ConversationSection() {
  const { t, languageMode, voiceSpeed } = useLanguage();
  const [selectedScenario, setSelectedScenario] = useState<RoleplayScenario | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showScenarioDialog, setShowScenarioDialog] = useState(false);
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

  const startScenario = (scenario: RoleplayScenario) => {
    setSelectedScenario(scenario);
    setShowScenarioDialog(true);
    
    // Generate scenario-specific opening message
    let openingMessage = '';
    switch (scenario.id) {
      case 'rp1':
        openingMessage = 'Welcome to our restaurant! Do you have a reservation, or would you like me to find you a table?';
        break;
      case 'rp2':
        openingMessage = 'Good morning! Thank you for coming in today. Please have a seat. Can you tell me a little about yourself?';
        break;
      case 'rp3':
        openingMessage = 'Good morning. What brings you in today? Please tell me about any symptoms you\'ve been experiencing.';
        break;
      case 'rp4':
        openingMessage = 'Hello! Welcome to our store. Is there anything specific you\'re looking for today?';
        break;
      case 'rp5':
        openingMessage = 'Welcome to our hotel! How may I assist you with your check-in today?';
        break;
      case 'rp6':
        openingMessage = 'Good morning everyone. Let\'s begin our meeting. First, let\'s review the agenda for today.';
        break;
      case 'rp7':
        openingMessage = 'Hello! I\'m here to help. What do you need assistance with today?';
        break;
      case 'rp8':
        openingMessage = 'I understand you have a concern. Please tell me more about what happened so I can help resolve this issue.';
        break;
      default:
        openingMessage = 'Hello! Let\'s start our conversation practice. How can I help you today?';
    }

    setMessages([
      {
        id: '1',
        role: 'ai',
        text: openingMessage,
        timestamp: Date.now(),
      },
    ]);
  };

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

    // Generate contextual AI response based on scenario
    setTimeout(() => {
      let aiResponse = '';
      
      if (selectedScenario) {
        switch (selectedScenario.id) {
          case 'rp1':
            aiResponse = 'Excellent choice! Our special today is grilled salmon with seasonal vegetables. Would you like to hear about our wine pairings?';
            break;
          case 'rp2':
            aiResponse = 'That sounds great! Can you tell me about a challenging situation you faced at your previous job and how you handled it?';
            break;
          case 'rp3':
            aiResponse = 'I see. How long have you been experiencing these symptoms? Have you taken any medication for this?';
            break;
          case 'rp4':
            aiResponse = 'We have a wonderful selection in that category. What size are you looking for? I can show you our best sellers.';
            break;
          case 'rp5':
            aiResponse = 'Perfect! I have your reservation here. May I see your ID and credit card for incidentals, please?';
            break;
          case 'rp6':
            aiResponse = 'That\'s a valid point. Let\'s discuss the budget implications and see how we can allocate resources more effectively.';
            break;
          case 'rp7':
            aiResponse = 'Of course! I\'d be happy to help with that. Let me guide you through the process step by step.';
            break;
          case 'rp8':
            aiResponse = 'I sincerely apologize for the inconvenience. Let me make this right for you. Here\'s what I can do...';
            break;
          default:
            aiResponse = 'That\'s interesting! Tell me more about that.';
        }
      }

      const aiMessage: ConversationMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: aiResponse,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      speakText(aiResponse);
    }, 1000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = voiceSpeed;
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

  const resetConversation = () => {
    if (selectedScenario) {
      startScenario(selectedScenario);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="bablo-section">
      <div className="bablo-container">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MessageCircle className="w-4 h-4" />
            {t('nav.conversation')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Daily Conversation Practice
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Practice real-life scenarios with AI. Choose a situation and have a natural conversation to build your confidence.
          </p>
        </div>

        {/* Scenarios Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {roleplayScenarios.map((scenario) => {
            const Icon = iconMap[scenario.icon] || MessageCircle;
            return (
              <Card
                key={scenario.id}
                className="lesson-card cursor-pointer group"
                onClick={() => startScenario(scenario)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-violet-600" />
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(scenario.difficulty)}`}>
                      {scenario.difficulty}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-gray-800 mb-2">
                    {languageMode === 'urdu' ? scenario.titleUrdu : scenario.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {languageMode === 'urdu' ? scenario.descriptionUrdu : scenario.description}
                  </p>

                  <div className="mt-4 flex items-center text-violet-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Start Practice</span>
                    <MessageCircle className="w-4 h-4 ml-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Tips Section */}
        <div className="max-w-3xl mx-auto mt-12">
          <Card className="bablo-card">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                Conversation Tips
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sky-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Listen Carefully</h4>
                    <p className="text-sm text-gray-600">Pay attention to what the AI says before responding.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sky-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Speak Naturally</h4>
                    <p className="text-sm text-gray-600">Don&apos;t worry about mistakes - just keep the conversation flowing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sky-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Use Context</h4>
                    <p className="text-sm text-gray-600">Think about the situation and respond appropriately.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sky-600 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Ask Questions</h4>
                    <p className="text-sm text-gray-600">If you don&apos;t understand, ask the AI to repeat or explain.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Conversation Dialog */}
        <Dialog open={showScenarioDialog} onOpenChange={setShowScenarioDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            {selectedScenario && (
              <>
                <DialogHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {(() => {
                        const Icon = iconMap[selectedScenario.icon] || MessageCircle;
                        return <Icon className="w-6 h-6 text-violet-600" />;
                      })()}
                      <DialogTitle>
                        {languageMode === 'urdu' ? selectedScenario.titleUrdu : selectedScenario.title}
                      </DialogTitle>
                    </div>
                    <Button variant="ghost" size="icon" onClick={resetConversation}>
                      <RotateCcw className="w-5 h-5" />
                    </Button>
                  </div>
                </DialogHeader>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto py-4 space-y-4 min-h-[300px] max-h-[400px]">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.role === 'ai'
                            ? 'bg-violet-50 text-gray-800 border border-violet-100'
                            : 'bg-gradient-to-r from-violet-500 to-purple-600 text-white'
                        }`}
                      >
                        {message.role === 'ai' && (
                          <div className="flex items-center gap-2 mb-1">
                            <img src="/bablo-mascot.png" alt="Bablo" className="w-5 h-5 object-contain" />
                            <span className="text-xs font-medium text-violet-600">AI Role</span>
                          </div>
                        )}
                        <p>{message.text}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleListening}
                      className={`microphone-button ${isListening ? 'listening' : ''} w-14 h-14`}
                    >
                      <Mic className="w-6 h-6" />
                    </button>
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleUserMessage(inputText)}
                      placeholder={isListening ? 'Listening...' : 'Type your response...'}
                      className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                      disabled={isListening}
                    />
                    <Button
                      onClick={() => handleUserMessage(inputText)}
                      disabled={!inputText.trim() || isListening}
                      className="rounded-full w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-600"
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
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
