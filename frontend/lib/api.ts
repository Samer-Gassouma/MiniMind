const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface ChatResponse {
  response: string;
  explanation: string;
  model_info: {
    type: string;
    method: string;
    educational_note: string;
  };
}

export interface SentimentResponse {
  text: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
  scores?: {
    positive?: number;
    negative?: number;
    neutral?: number;
    compound?: number;
    polarity?: number;
    subjectivity?: number;
    confidence?: number;
  };
  model_info?: {
    type: string;
    method: string;
    educational_note: string;
  };
  explanation?: string;
  error?: string;
  transparency?: {
    processing_steps?: string[];
    word_contributions?: Array<{
      word: string;
      polarity: number;
      contribution: 'positive' | 'negative';
    }>;
    tokenization?: {
      original_text: string;
      tokens: string[];
      token_count: number;
      special_tokens: string[];
    };
    model_architecture?: {
      base_model: string;
      layers: number;
      attention_heads: number;
      hidden_size: number;
      fine_tuned_on: string;
    };
    decision_process?: {
      input: string;
      tokens_processed: number;
      label_probabilities: {
        neutral: number;
        positive: number;
        negative: number;
      };
      selected_label: string;
      confidence: number;
    };
    decision_thresholds?: {
      positive: string;
      negative: string;
      neutral: string;
    };
  };
  // For dual model responses
  models?: {
    vader?: {
      sentiment: 'positive' | 'negative' | 'neutral';
      scores: {
        positive: number;
        negative: number;
        neutral: number;
        compound: number;
        polarity: number;
        subjectivity: number;
      };
      model_info: {
        type: string;
        method: string;
        educational_note: string;
      };
      explanation: string;
      transparency?: {
        processing_steps?: string[];
        word_contributions?: Array<{
          word: string;
          polarity: number;
          contribution: 'positive' | 'negative';
        }>;
        decision_thresholds?: {
          positive: string;
          negative: string;
          neutral: string;
        };
      };
    };
    tunibert?: {
      sentiment: 'positive' | 'negative' | 'neutral';
      scores: {
        confidence: number;
        neutral: number;
        positive: number;
        negative: number;
      };
      model_info: {
        type: string;
        method: string;
        educational_note: string;
      };
      explanation: string;
      error?: string;
      transparency?: {
        processing_steps?: string[];
        tokenization?: {
          original_text: string;
          tokens: string[];
          token_count: number;
          special_tokens: string[];
        };
        model_architecture?: {
          base_model: string;
          layers: number;
          attention_heads: number;
          hidden_size: number;
          fine_tuned_on: string;
        };
        decision_process?: {
          input: string;
          tokens_processed: number;
          label_probabilities: {
            neutral: number;
            positive: number;
            negative: number;
          };
          selected_label: string;
          confidence: number;
        };
      };
    };
  };
  comparison?: {
    vader_sentiment: string;
    tunibert_sentiment: string;
    agreement: boolean | null;
  };
}

export interface ImageClassificationResponse {
  image_info: {
    width: number;
    height: number;
    format: string;
    aspect_ratio: number;
    shape: string;
  };
  analysis: {
    dominant_color: string;
    average_rgb: {
      red: number;
      green: number;
      blue: number;
    };
  };
  model_info: {
    type: string;
    method: string;
    educational_note: string;
  };
  explanation: string;
}

export async function sendChatMessage(message: string, conversationHistory: any[] = []): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, conversation_history: conversationHistory }),
  });

  if (!response.ok) {
    throw new Error('Failed to send chat message');
  }

  return response.json();
}

export async function analyzeSentiment(text: string, model: 'vader' | 'tunibert' | 'both' = 'vader'): Promise<SentimentResponse> {
  const response = await fetch(`${API_BASE_URL}/api/sentiment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, model }),
  });

  if (!response.ok) {
    throw new Error('Failed to analyze sentiment');
  }

  return response.json();
}

export async function classifyImage(file: File): Promise<ImageClassificationResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/api/image/classify`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to classify image');
  }

  return response.json();
}

