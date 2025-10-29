import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X, Globe } from 'lucide-react';
import { generateAIResponse, saveChatMessage, type Language } from '../services/aiAssistantService';

interface AIAssistantProps {
  context?: any;
  initialOpen?: boolean;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ context, initialOpen = false }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<Language>('EN');
  const [sessionId] = useState(crypto.randomUUID());
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'HI', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'TA', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'BN', name: 'বাংলা', flag: '🇮🇳' },
  ];

  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        role: 'assistant',
        text: language === 'EN' ? 'Hello! I am your AI Travel Assistant. How can I help you today?' :
              language === 'HI' ? 'नमस्ते! मैं आपका AI यात्रा सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?' :
              language === 'TA' ? 'வணக்கம்! நான் உங்கள் AI பயண உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?' :
              'হ্যালো! আমি আপনার AI ভ্রমণ সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      await saveChatMessage(sessionId, input, 'user', language, context);

      const response = await generateAIResponse(input, language, context);

      const assistantMessage: Message = {
        role: 'assistant',
        text: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      await saveChatMessage(sessionId, response, 'assistant', language, context);
    } catch (error) {
      console.error('AI Assistant error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110 z-50"
        aria-label="Open AI Assistant"
      >
        <Bot className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-2xl flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6" />
          <div>
            <h3 className="font-bold">AI Travel Assistant</h3>
            <p className="text-xs text-blue-100">Smart suggestions & help</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative group">
            <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            <div className="absolute right-0 top-full mt-2 bg-white text-gray-900 rounded-lg shadow-xl p-2 hidden group-hover:block min-w-[150px]">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as Language)}
                  className={`w-full text-left px-3 py-2 rounded hover:bg-blue-50 transition-colors ${
                    language === lang.code ? 'bg-blue-100 font-semibold' : ''
                  }`}
                >
                  {lang.flag} {lang.name}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white text-gray-900 rounded-bl-none shadow-sm border border-gray-200'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              <p
                className={`text-xs mt-2 ${
                  message.role === 'user' ? 'text-blue-100' : 'text-gray-400'
                }`}
              >
                {message.timestamp.toLocaleTimeString('en-IN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-900 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm border border-gray-200">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              language === 'EN' ? 'Ask me anything...' :
              language === 'HI' ? 'मुझसे कुछ भी पूछें...' :
              language === 'TA' ? 'என்னிடம் எதையும் கேளுங்கள்...' :
              'আমাকে যেকোনো কিছু জিজ্ঞাসা করুন...'
            }
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
