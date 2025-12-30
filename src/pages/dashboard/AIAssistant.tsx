import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  typing?: boolean;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: "assistant", content: "Hello! I'm your AI productivity assistant. I can help you create tasks, schedule meetings, and optimize your workflow. What would you like to do today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => { scrollToBottom(); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse = generateAIResponse(userMsg.content);
      setMessages(prev => [...prev, { id: Date.now(), role: "assistant", content: aiResponse }]);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (input.includes('task') || input.includes('todo')) {
      return "I've created a new task for you. Would you like me to set a priority level or due date?";
    }
    if (input.includes('meeting') || input.includes('schedule')) {
      return "I can help schedule that meeting. What time works best for you? I'll check your calendar for conflicts.";
    }
    if (input.includes('email') || input.includes('message')) {
      return "I can help draft that email. Should I use a formal or casual tone? I'll also check for any important contacts.";
    }
    if (input.includes('report') || input.includes('summary')) {
      return "I'll generate a comprehensive report based on your recent activities. This will include productivity metrics and key insights.";
    }
    if (input.includes('reminder') || input.includes('alert')) {
      return "Reminder set! I'll notify you at the specified time. You can also set recurring reminders if needed.";
    }
    if (input.includes('help') || input.includes('what can you do')) {
      return "I can help you with: \n• Creating and managing tasks\n• Scheduling meetings\n• Drafting emails\n• Generating reports\n• Setting reminders\n• Analyzing your productivity\n\nWhat would you like to start with?";
    }

    const responses = [
      "I understand. Let me process that request and provide you with the best solution.",
      "That's a great point. I'll analyze your workflow and suggest the most efficient approach.",
      "I can definitely help with that. Based on your patterns, here's what I recommend.",
      "Excellent idea! I'll integrate this with your existing productivity tools for maximum efficiency.",
      "I've processed your request. This aligns well with your current goals and priorities."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">AI Assistant</h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Chat-based AI assistant for task creation and more
        </p>
      </div>

      {/* Chat Card */}
      <Card className="glass-card flex-1 flex flex-col overflow-hidden">
        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2 sm:gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
            >
              {msg.role === "assistant" && (
                <div className="p-2 rounded-lg bg-primary/20 h-fit flex items-center justify-center">
                  <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                </div>
              )}

              <div
                className={`p-2 sm:p-3 rounded-xl break-words max-w-full sm:max-w-[80%] ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-foreground"
                  }`}
              >
                <p className="text-sm sm:text-base">{msg.content}</p>
              </div>

              {msg.role === "user" && (
                <div className="p-2 rounded-lg bg-secondary h-fit flex items-center justify-center">
                  <User className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 sm:gap-3">
              <div className="p-2 rounded-lg bg-primary/20 flex items-center justify-center">
                <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="bg-secondary/50 p-2 sm:p-3 rounded-xl">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        {/* Input */}
        <div className="p-2 sm:p-4 border-t border-border">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 w-full"
            />
            <Button
              onClick={sendMessage}
              variant="glow"
              disabled={!input.trim()}
              className="w-full sm:w-auto"
            >
              <Send className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AIAssistant;
