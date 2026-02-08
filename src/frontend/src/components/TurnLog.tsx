import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef } from 'react';

interface TurnLogProps {
  messages: string[];
}

export default function TurnLog({ messages }: TurnLogProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adventure Log</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] w-full rounded-md border p-4" ref={scrollRef}>
          <div className="space-y-3">
            {messages.length === 0 ? (
              <p className="text-muted-foreground italic text-center py-8">
                Your adventure awaits! Take an action to begin...
              </p>
            ) : (
              messages.map((message, index) => (
                <div 
                  key={index}
                  className="text-sm leading-relaxed p-3 rounded-lg bg-accent/30 border border-border"
                >
                  {message}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
