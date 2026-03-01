'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { suggestDoctorSpecialty } from '@/ai/flows/suggest-doctor-specialty';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Bot, Send, ArrowLeft, MessageSquare, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export default function AppointmentRoutingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { sender: 'ai', text: 'Hello! I am your symptom guide. What health concerns or symptoms are you experiencing today?' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isLoading]);

  const handleSendMessage = async () => {
    if (!symptoms.trim() || isLoading) return;

    const userText = symptoms;
    const newHistory: Message[] = [...chatHistory, { sender: 'user', text: userText }];
    setChatHistory(newHistory);
    setSymptoms('');
    setIsLoading(true);

    try {
      const { suggestedSpecialty } = await suggestDoctorSpecialty({ inputText: userText });
      setChatHistory([
        ...newHistory,
        {
          sender: 'ai',
          text: `Based on the symptoms you've described, I suggest consulting with a ${suggestedSpecialty}. They specialize in this area and can provide a proper clinical evaluation.`
        },
      ]);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: 'Failed to suggest a specialty.',
      });
      setChatHistory([
        ...newHistory,
        { sender: 'ai', text: 'I had a bit of trouble analyzing that. Could you describe your symptoms again with more detail?' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-6 sm:p-12">
      <div className="w-full max-w-3xl mb-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 mb-8 group transition-all">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Return to Dashboard
        </Link>
        <div className="flex flex-col items-center text-center">
          <div className="p-4 bg-primary/10 rounded-3xl mb-6 shadow-sm">
            <MessageSquare className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-black tracking-tight text-foreground mb-4">
            Symptom Guide
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl">
            Chat with our AI assistant to find the right medical department for your symptoms.
          </p>
        </div>
      </div>

      <Card className="w-full max-w-3xl glass-card border-none rounded-[2rem] overflow-hidden flex flex-col shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <CardHeader className="bg-primary p-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-white text-xl font-bold">HealthParse AI Assistant</CardTitle>
              <p className="text-white/70 text-sm font-medium">Ready to help you find care</p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0 flex-1">
          <div 
            ref={scrollRef}
            className="h-[450px] overflow-y-auto p-8 space-y-6 scroll-smooth"
          >
            {chatHistory.map((message, index) => (
              <div 
                key={index} 
                className={`flex items-start gap-4 ${message.sender === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div className={`p-2 rounded-xl flex-shrink-0 ${message.sender === 'user' ? 'bg-primary' : 'bg-muted'}`}>
                  {message.sender === 'ai' ? <Bot className="w-5 h-5 text-primary" /> : <User className="w-5 h-5 text-white" />}
                </div>
                <div className={`rounded-2xl px-6 py-4 max-w-[80%] shadow-sm ${
                  message.sender === 'user' 
                  ? 'bg-primary text-white font-medium rounded-tr-none' 
                  : 'bg-white border text-foreground font-medium rounded-tl-none'
                }`}>
                  <p className="leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 animate-in fade-in duration-300">
                <div className="p-2 bg-muted rounded-xl">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div className="rounded-2xl px-6 py-4 bg-white border font-medium rounded-tl-none flex items-center gap-2">
                  <span className="text-muted-foreground">Analyzing symptoms</span>
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-8 border-t bg-muted/20">
          <div className="flex w-full items-center gap-4 bg-white p-2 rounded-2xl border shadow-inner focus-within:ring-2 ring-primary/20 transition-all">
            <Input
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="E.g., I have a persistent cough and mild fever..."
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isLoading}
              className="border-none shadow-none focus-visible:ring-0 text-lg px-4"
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={isLoading || !symptoms.trim()}
              className="h-12 w-12 rounded-xl p-0 shrink-0 shadow-lg shadow-primary/20"
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            </Button>
          </div>
        </CardFooter>
      </Card>
      
      <div className="mt-8 flex items-center gap-2 text-muted-foreground text-sm font-medium">
        <Sparkles className="w-4 h-4 text-primary" />
        AI provides general suggestions. Always consult a healthcare professional for diagnosis.
      </div>
    </main>
  );
}