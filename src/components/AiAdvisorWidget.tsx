import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Bot, User, RefreshCw, ChevronRight, Phone } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiAdvisorWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

const DEFAULT_PROMPTS = [
  "What funding am I eligible for under Support at Home?",
  "Can Mum stay at home if she needs daily nursing care?",
  "I need urgent help after a hospital stay.",
  "How do I switch to Your Era from my current provider?",
  "What services are included in personal care?"
];

export const AiAdvisorWidget: React.FC<AiAdvisorWidgetProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I am your Your Era Care & Funding Assistant. Whether you're researching Support at Home funding for yourself or a family member, ask me anything about eligibility, services, pricing, or transitioning home.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = textToSend || inputValue;
    if (!prompt.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const historyPayload = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text
      }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: prompt,
          history: historyPayload
        })
      });

      const data = await response.json();

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply || "Thank you for reaching out. Please feel free to book a direct consultation with our Registered Nurses for step-by-step guidance.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error('Error fetching AI response:', err);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "I am having trouble connecting right now. Please call Your Era directly on +61 421 906 041 or book a consultation with our clinical team.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
      id="ai-widget-backdrop"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF9F6] w-full max-w-lg h-full shadow-2xl border-l border-[#E8E4DC] flex flex-col justify-between"
        id="ai-widget-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E8E4DB] bg-[#FAF9F6] flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#2D2D2D] text-[#C5A059] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#1A1A1A]">
                Your Era Advisor
              </h3>
              <p className="text-[11px] text-[#8C8275]">
                Ask us anything • Instant Support & Eligibility Guide
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#666] hover:text-[#1A1A1A] hover:bg-[#F5F2ED] transition-colors"
            id="close-ai-widget-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Message List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex space-x-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#2D2D2D] text-white rounded-br-none'
                    : 'bg-white border border-[#E8E4DB] text-[#1A1A1A] rounded-bl-none shadow-sm'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <div
                  className={`text-[10px] mt-2 font-mono ${
                    msg.sender === 'user' ? 'text-[#A1A1AA] text-right' : 'text-[#A1A1AA]'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#2D2D2D] text-white flex items-center justify-center shrink-0 mt-1 text-xs font-bold">
                  You
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-xs text-[#8C8275] bg-white p-3 rounded-xl border border-[#E8E4DB] w-fit">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C5A059]" />
              <span>Your Era Advisor is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="p-3 border-t border-[#E8E4DB] bg-[#F5F2ED] overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2 shrink-0">
          {DEFAULT_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] bg-white hover:bg-[#FAF9F6] text-[#555] hover:text-[#1A1A1A] px-3 py-1.5 rounded-full border border-[#E5E2D9] shrink-0 transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar & Footer */}
        <div className="p-4 border-t border-[#E8E4DB] bg-[#FAF9F6] space-y-3 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about funding, eligibility, care services..."
              className="flex-1 bg-white border border-[#E5E2D9] rounded-full px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
              id="ai-input-field"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-[#2D2D2D] hover:bg-[#1A1A1A] disabled:opacity-50 text-white p-2.5 rounded-full transition-colors cursor-pointer"
              id="ai-send-btn"
            >
              <Send className="w-4 h-4 text-[#C5A059]" />
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-[#8C8275] pt-1">
            <span>Speak directly with an RN: <strong>+61 421 906 041</strong></span>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="text-[#C5A059] font-semibold hover:underline cursor-pointer"
            >
              Book Consultation →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
