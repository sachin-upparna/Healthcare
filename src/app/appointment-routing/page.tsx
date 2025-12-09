'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { suggestDoctorSpecialty } from '@/ai/flows/suggest-doctor-specialty';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Bot, Send, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export default function AppointmentRoutingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { sender: 'ai', text: 'What symptoms are you experiencing?' }
  ]);
  const { toast } = useToast();

  const handleSendMessage = async () => {
    if (!symptoms.trim()) return;

    const newHistory: Message[] = [...chatHistory, { sender: 'user', text: symptoms }];
    setChatHistory(newHistory);
    setSymptoms('');
    setIsLoading(true);

    try {
      const { suggestedSpecialty } = await suggestDoctorSpecialty({ inputText: symptoms });
      setChatHistory([
        ...newHistory,
        {
          sender: 'ai',
          text: `Based on your symptoms, you might consider consulting with a ${suggestedSpecialty}.`
        },
        {
            sender: 'ai',
            text: `Would you like me to find a ${suggestedSpecialty} near you?`
        }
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
        { sender: 'ai', text: 'I had trouble analyzing that. Could you describe your symptoms differently?' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-2xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
        </Link>
      </div>

      <div className="flex flex-col items-center text-center max-w-2xl mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          Appointment Routing
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Describe your symptoms in the chat below, and our AI will suggest the right type of doctor to see.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Symptom Checker</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 h-80 overflow-y-auto p-4 border rounded-md bg-muted/20">
            {chatHistory.map((message, index) => (
              <div key={index} className={`flex items-start gap-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                {message.sender === 'ai' && <Bot className="w-6 h-6 text-primary flex-shrink-0" />}
                <div className={`rounded-lg px-4 py-2 max-w-[80%] ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>
                  <p>{message.text}</p>
                </div>
                {message.sender === 'user' && <User className="w-6 h-6 text-muted-foreground flex-shrink-0" />}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                  <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                  <div className="rounded-lg px-4 py-2 bg-background">
                      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <div className="flex w-full items-center space-x-2">
            <Input
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Type your symptoms here..."
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isLoading}
            />
            <Button onClick={handleSendMessage} disabled={isLoading}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </main>
  );
}
