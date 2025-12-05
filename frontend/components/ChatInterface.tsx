'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sendChatMessage, type ChatResponse } from '@/lib/api';

export function ChatInterface() {
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState<Array<{ role: 'user' | 'assistant'; content: string; explanation?: string; modelInfo?: any }>>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;
    setMessage('');
    setConversation(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response: ChatResponse = await sendChatMessage(userMessage, conversation);
      setConversation(prev => [...prev, {
        role: 'assistant',
        content: response.response,
        explanation: response.explanation,
        modelInfo: response.model_info,
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setConversation(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>AI Chat Assistant</CardTitle>
          <CardDescription>
            Ask questions about AI and learn how chatbots work
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4">
          <div className="flex-1 overflow-y-auto space-y-4 p-4 border rounded-lg bg-muted/50">
            {conversation.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                Start a conversation! Try asking: &quot;What is AI?&quot; or &quot;How does image recognition work?&quot;
              </div>
            ) : (
              conversation.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-2 sm:p-3 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background border'
                    }`}
                  >
                    <p className="text-xs sm:text-sm break-words">{msg.content}</p>
                    {msg.explanation && (
                      <div className="mt-2 pt-2 border-t border-muted">
                        <p className="text-xs text-muted-foreground italic">
                          💡 {msg.explanation}
                        </p>
                      </div>
                    )}
                    {msg.modelInfo && (
                      <div className="mt-2 pt-2 border-t border-muted">
                        <p className="text-xs text-muted-foreground">
                          <strong>Model:</strong> {msg.modelInfo.type} - {msg.modelInfo.method}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {msg.modelInfo.educational_note}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-background border rounded-lg p-3">
                  <p className="text-sm text-muted-foreground">Thinking...</p>
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question about AI..."
              disabled={loading}
              className="text-sm sm:text-base"
            />
            <Button onClick={handleSend} disabled={loading || !message.trim()} className="shrink-0">
              <span className="hidden sm:inline">Send</span>
              <span className="sm:hidden">→</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

