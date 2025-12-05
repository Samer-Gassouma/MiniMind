'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChatInterface } from '@/components/ChatInterface';
import { SentimentAnalyzer } from '@/components/SentimentAnalyzer';
import { ImageClassifier } from '@/components/ImageClassifier';

export default function WidgetPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-6xl">
        <div className="text-center mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MiniMind
          </h1>
          <p className="text-sm sm:text-lg text-muted-foreground">
            Discover and experiment with artificial intelligence
          </p>
        </div>

        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="chat" className="text-xs sm:text-sm py-2 px-2 sm:px-4">AI Chat</TabsTrigger>
            <TabsTrigger value="sentiment" className="text-xs sm:text-sm py-2 px-2 sm:px-4">Sentiment</TabsTrigger>
            <TabsTrigger value="image" className="text-xs sm:text-sm py-2 px-2 sm:px-4">Image</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-4 sm:mt-6">
            <div className="h-[400px] sm:h-[500px] md:h-[600px]">
              <ChatInterface />
            </div>
          </TabsContent>

          <TabsContent value="sentiment" className="mt-4 sm:mt-6">
            <SentimentAnalyzer />
          </TabsContent>

          <TabsContent value="image" className="mt-4 sm:mt-6">
            <ImageClassifier />
          </TabsContent>
        </Tabs>

        <div className="mt-4 sm:mt-8 p-3 sm:p-4 bg-muted/50 rounded-lg text-center text-xs sm:text-sm text-muted-foreground">
          <p>
            Educational AI platform demonstrating chatbots, sentiment analysis, and image recognition.
          </p>
        </div>
      </div>
    </div>
  );
}

