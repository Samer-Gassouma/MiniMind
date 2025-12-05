import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChatInterface } from '@/components/ChatInterface';
import { SentimentAnalyzer } from '@/components/SentimentAnalyzer';
import { ImageClassifier } from '@/components/ImageClassifier';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MiniMind
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover and experiment with artificial intelligence in a simple and interactive way
          </p>
        </div>

        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="chat">AI Chat</TabsTrigger>
            <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
            <TabsTrigger value="image">Image Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-6">
            <div className="h-[400px] sm:h-[500px] md:h-[600px]">
              <ChatInterface />
            </div>
          </TabsContent>

          <TabsContent value="sentiment" className="mt-6">
            <SentimentAnalyzer />
          </TabsContent>

          <TabsContent value="image" className="mt-6">
            <ImageClassifier />
          </TabsContent>
        </Tabs>

        <div className="mt-8 p-4 bg-muted/50 rounded-lg text-center text-sm text-muted-foreground">
          <p>
            This educational platform demonstrates AI concepts including chatbots, sentiment analysis, and image recognition.
            Each feature includes explanations of how the AI models work.
          </p>
        </div>
      </div>
    </div>
  );
}
