"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const botResponses: Record<string, Record<string, string>> = {
  en: {
    greeting: "Hello! Welcome to NEVUX Trading Academy. How can I help you today?",
    program: "Our program is a 3-month intensive trading course covering Price Action, Smart Money Concept, and ICT strategies. We have 3 sessions per week, each lasting 1 hour.",
    price: "For pricing information and enrollment details, please contact us via WhatsApp or email. We offer flexible payment plans!",
    duration: "The full program is 3 months (12 weeks) with 3 sessions per week, totaling 36 hours of live training.",
    start: "New batches start every month. Contact us to check the next available start date!",
    contact: "You can reach us via WhatsApp, email at info@nevuxacademy.com, or through our contact page.",
    default: "Thank you for your question! For more detailed information, please contact our team via WhatsApp or visit our contact page.",
  },
  ar: {
    greeting: "مرحبا! أهلاً بك في أكاديمية NEVUX للتداول. كيف يمكنني مساعدتك اليوم؟",
    program: "برنامجنا هو دورة تداول مكثفة لمدة 3 أشهر تغطي حركة السعر ومفهوم المال الذكي واستراتيجيات ICT. لدينا 3 جلسات في الأسبوع، كل منها تستمر ساعة واحدة.",
    price: "للحصول على معلومات الأسعار وتفاصيل التسجيل، يرجى الاتصال بنا عبر واتساب أو البريد الإلكتروني. نقدم خطط دفع مرنة!",
    duration: "البرنامج الكامل 3 أشهر (12 أسبوعًا) مع 3 جلسات في الأسبوع، بإجمالي 36 ساعة من التدريب المباشر.",
    start: "تبدأ الدفعات الجديدة كل شهر. اتصل بنا للتحقق من تاريخ البدء المتاح التالي!",
    contact: "يمكنك الوصول إلينا عبر واتساب أو البريد الإلكتروني info@nevuxacademy.com أو من خلال صفحة الاتصال.",
    default: "شكرًا على سؤالك! للحصول على معلومات أكثر تفصيلاً، يرجى الاتصال بفريقنا عبر واتساب أو زيارة صفحة الاتصال.",
  },
  fr: {
    greeting: "Bonjour! Bienvenue à l'Académie de Trading NEVUX. Comment puis-je vous aider aujourd'hui?",
    program: "Notre programme est une formation intensive de 3 mois couvrant le Price Action, le Smart Money Concept et les stratégies ICT. Nous avons 3 sessions par semaine, chacune d'une heure.",
    price: "Pour les informations sur les tarifs et les détails d'inscription, veuillez nous contacter via WhatsApp ou email. Nous offrons des plans de paiement flexibles!",
    duration: "Le programme complet dure 3 mois (12 semaines) avec 3 sessions par semaine, totalisant 36 heures de formation en direct.",
    start: "De nouvelles sessions commencent chaque mois. Contactez-nous pour vérifier la prochaine date de début disponible!",
    contact: "Vous pouvez nous joindre via WhatsApp, email à info@nevuxacademy.com, ou via notre page de contact.",
    default: "Merci pour votre question! Pour des informations plus détaillées, veuillez contacter notre équipe via WhatsApp ou visiter notre page de contact.",
  },
};

const quickReplies: Record<string, string[]> = {
  en: ["Program Info", "Pricing", "Duration", "Start Date", "Contact"],
  ar: ["معلومات البرنامج", "الأسعار", "المدة", "تاريخ البدء", "اتصل"],
  fr: ["Info Programme", "Tarifs", "Durée", "Date de Début", "Contact"],
};

const quickReplyKeys = ["program", "price", "duration", "start", "contact"];

export function Chatbot() {
  const { language, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([
          {
            id: 1,
            text: botResponses[language]?.greeting || botResponses.en.greeting,
            isBot: true,
            timestamp: new Date(),
          },
        ]);
      }, 500);
    }
  }, [isOpen, language, messages.length]);

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    const responses = botResponses[language] || botResponses.en;

    if (lowerInput.includes("program") || lowerInput.includes("course") || lowerInput.includes("برنامج") || lowerInput.includes("programme")) {
      return responses.program;
    }
    if (lowerInput.includes("price") || lowerInput.includes("cost") || lowerInput.includes("سعر") || lowerInput.includes("tarif") || lowerInput.includes("prix")) {
      return responses.price;
    }
    if (lowerInput.includes("duration") || lowerInput.includes("long") || lowerInput.includes("مدة") || lowerInput.includes("durée")) {
      return responses.duration;
    }
    if (lowerInput.includes("start") || lowerInput.includes("begin") || lowerInput.includes("بدء") || lowerInput.includes("commence")) {
      return responses.start;
    }
    if (lowerInput.includes("contact") || lowerInput.includes("reach") || lowerInput.includes("اتصل") || lowerInput.includes("joindre")) {
      return responses.contact;
    }
    return responses.default;
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: getBotResponse(text),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (index: number) => {
    const key = quickReplyKeys[index];
    const responses = botResponses[language] || botResponses.en;
    
    const userMessage: Message = {
      id: Date.now(),
      text: (quickReplies[language] || quickReplies.en)[index],
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: responses[key] || responses.default,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isOpen
            ? "bg-muted text-foreground rotate-0"
            : "bg-primary text-primary-foreground hover:scale-110 animate-pulse-gold"
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-24 ${dir === "rtl" ? "left-6" : "right-6"} z-50 w-[350px] sm:w-[400px] h-[500px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up`}
          dir={dir}
        >
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">NEVUX Assistant</h3>
              <p className="text-xs opacity-80">Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? "bg-muted text-foreground rounded-tl-none"
                      : "bg-primary text-primary-foreground rounded-tr-none"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <span className="text-[10px] opacity-60 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted p-3 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 border-t border-border bg-card">
            <div className="flex flex-wrap gap-2">
              {(quickReplies[language] || quickReplies.en).map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReply(index)}
                  className="px-3 py-1 text-xs rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-card">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputValue);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={language === "ar" ? "اكتب رسالتك..." : language === "fr" ? "Tapez votre message..." : "Type your message..."}
                className="flex-1 px-4 py-2 rounded-full bg-muted border-none text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button
                type="submit"
                size="icon"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!inputValue.trim()}
              >
                <Send className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
