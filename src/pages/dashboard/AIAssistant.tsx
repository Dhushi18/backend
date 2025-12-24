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

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const responses = [
        "I've added that task to your list with a medium priority. Would you like me to set a reminder?",
        "Great idea! I've scheduled that for tomorrow at 10 AM. I'll send you a reminder 30 minutes before.",
        "I've analyzed your schedule and found the optimal time slot. Shall I book it?",
      ];
      setMessages(prev => [...prev, { id: Date.now(), role: "assistant", content: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col animate-fade-in">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-foreground">AI Assistant</h2>
        <p className="text-muted-foreground">Chat-based AI assistant for task creation and more</p>
      </div>

      <Card className="glass-card flex-1 flex flex-col overflow-hidden">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "assistant" && (
                <div className="p-2 rounded-lg bg-primary/20 h-fit"><Bot className="h-4 w-4 text-primary" /></div>
              )}
              <div className={`max-w-[80%] p-3 rounded-xl ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary/50"}`}>
                <p className="text-sm">{msg.content}</p>
              </div>
              {msg.role === "user" && (
                <div className="p-2 rounded-lg bg-secondary h-fit"><User className="h-4 w-4" /></div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="p-2 rounded-lg bg-primary/20"><Bot className="h-4 w-4 text-primary" /></div>
              <div className="bg-secondary/50 p-3 rounded-xl"><div className="flex gap-1"><span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" /><span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{animationDelay:"0.1s"}} /><span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{animationDelay:"0.2s"}} /></div></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <div className="p-4 border-t border-border">
          <div className="flex gap-3">
            <Input placeholder="Type your message..." value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === "Enter" && sendMessage()} className="flex-1" />
            <Button onClick={sendMessage} variant="glow"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AIAssistant;
