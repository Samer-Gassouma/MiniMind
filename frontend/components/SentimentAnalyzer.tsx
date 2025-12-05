'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { analyzeSentiment, type SentimentResponse } from '@/lib/api';

export function SentimentAnalyzer() {
  const [text, setText] = useState('');
  const [selectedModel, setSelectedModel] = useState<'vader' | 'tunibert' | 'both'>('vader');
  const [result, setResult] = useState<SentimentResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    try {
      const response = await analyzeSentiment(text, selectedModel);
      setResult(response);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      alert('Failed to analyze sentiment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600 dark:text-green-400';
      case 'negative':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getSentimentBgColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 dark:bg-green-900/20';
      case 'negative':
        return 'bg-red-100 dark:bg-red-900/20';
      default:
        return 'bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const renderSingleModelResult = (modelData: any, modelName: string) => {
    if (!modelData || modelData.error) {
      return (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400">
            <strong>{modelName}:</strong> {modelData?.error || 'Error loading model'}
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className={`p-4 rounded-lg ${getSentimentBgColor(modelData.sentiment)}`}>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-semibold">{modelName} Sentiment:</span>
            <span className={`font-bold text-lg ${getSentimentColor(modelData.sentiment)}`}>
              {modelData.sentiment.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{modelData.explanation}</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-sm sm:text-base">Detailed Scores:</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {modelData.scores.positive !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Positive</div>
                <div className="text-lg font-semibold">{modelData.scores.positive.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.negative !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Negative</div>
                <div className="text-lg font-semibold">{modelData.scores.negative.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.neutral !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Neutral</div>
                <div className="text-lg font-semibold">{modelData.scores.neutral.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.compound !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Compound</div>
                <div className="text-lg font-semibold">{modelData.scores.compound.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.polarity !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Polarity</div>
                <div className="text-lg font-semibold">{modelData.scores.polarity.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.subjectivity !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Subjectivity</div>
                <div className="text-lg font-semibold">{modelData.scores.subjectivity.toFixed(3)}</div>
              </div>
            )}
            {modelData.scores.confidence !== undefined && (
              <div>
                <div className="text-sm text-muted-foreground">Confidence</div>
                <div className="text-lg font-semibold">{(modelData.scores.confidence * 100).toFixed(1)}%</div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <h4 className="font-semibold mb-2">How it works:</h4>
          <p className="text-sm text-muted-foreground mb-2">
            <strong>Model:</strong> {modelData.model_info.type}
          </p>
          <p className="text-sm text-muted-foreground mb-2">
            <strong>Method:</strong> {modelData.model_info.method}
          </p>
          <p className="text-sm text-muted-foreground">
            {modelData.model_info.educational_note}
          </p>
        </div>

        {/* Enhanced Transparency Features */}
        {modelData.transparency && (
          <div className="space-y-4">
            {/* Processing Steps */}
            {modelData.transparency.processing_steps && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-100">Processing Steps:</h4>
                <ol className="space-y-2 text-sm">
                  {modelData.transparency.processing_steps.map((step: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-semibold text-blue-600 dark:text-blue-400 shrink-0">{idx + 1}.</span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Word Contributions (VADER) */}
            {modelData.transparency.word_contributions && modelData.transparency.word_contributions.length > 0 && (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-semibold mb-3 text-green-900 dark:text-green-100">Word-Level Analysis:</h4>
                <div className="flex flex-wrap gap-2">
                  {modelData.transparency.word_contributions.map((word: any, idx: number) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        word.contribution === 'positive'
                          ? 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200'
                          : 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200'
                      }`}
                      title={`Polarity: ${word.polarity}`}
                    >
                      {word.word} ({word.polarity > 0 ? '+' : ''}{word.polarity.toFixed(2)})
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Words with significant sentiment contribution are highlighted. Numbers show polarity scores.
                </p>
              </div>
            )}

            {/* Tokenization (TuniBert) */}
            {modelData.transparency.tokenization && (
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h4 className="font-semibold mb-3 text-purple-900 dark:text-purple-100">Tokenization:</h4>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium">Original Text:</span>
                    <p className="text-sm text-muted-foreground mt-1 p-2 bg-background rounded border">
                      {modelData.transparency.tokenization.original_text}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Tokens ({modelData.transparency.tokenization.token_count}):</span>
                    <div className="flex flex-wrap gap-1 mt-2 p-2 bg-background rounded border">
                      {modelData.transparency.tokenization.tokens.slice(0, 30).map((token: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded text-xs"
                        >
                          {token}
                        </span>
                      ))}
                      {modelData.transparency.tokenization.tokens.length > 30 && (
                        <span className="text-xs text-muted-foreground">+{modelData.transparency.tokenization.tokens.length - 30} more</span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    BERT tokenizer splits text into subword tokens. Special tokens: {modelData.transparency.tokenization.special_tokens.join(', ')}
                  </p>
                </div>
              </div>
            )}

            {/* Model Architecture (TuniBert) */}
            {modelData.transparency.model_architecture && (
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                <h4 className="font-semibold mb-3 text-indigo-900 dark:text-indigo-100">Model Architecture:</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                  <div>
                    <div className="text-muted-foreground">Base Model</div>
                    <div className="font-semibold">{modelData.transparency.model_architecture.base_model}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Layers</div>
                    <div className="font-semibold">{modelData.transparency.model_architecture.layers}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Attention Heads</div>
                    <div className="font-semibold">{modelData.transparency.model_architecture.attention_heads}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Hidden Size</div>
                    <div className="font-semibold">{modelData.transparency.model_architecture.hidden_size}</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Fine-tuned on: {modelData.transparency.model_architecture.fine_tuned_on}
                </p>
              </div>
            )}

            {/* Decision Process */}
            {modelData.transparency.decision_process && (
              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <h4 className="font-semibold mb-3 text-amber-900 dark:text-amber-100">Decision Process:</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Tokens Processed:</span>{' '}
                    <span className="text-muted-foreground">{modelData.transparency.decision_process.tokens_processed}</span>
                  </div>
                  <div>
                    <span className="font-medium">Label Probabilities:</span>
                    <div className="mt-1 space-y-1">
                      {Object.entries(modelData.transparency.decision_process.label_probabilities).map(([label, prob]: [string, any]) => (
                        <div key={label} className="flex items-center gap-2">
                          <div className="w-20 text-xs capitalize">{label}:</div>
                          <div className="flex-1 bg-background rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full ${
                                label === 'positive' ? 'bg-green-500' :
                                label === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                              }`}
                              style={{ width: `${prob * 100}%` }}
                            />
                          </div>
                          <div className="w-12 text-xs text-muted-foreground text-right">{(prob * 100).toFixed(1)}%</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-amber-300 dark:border-amber-700">
                    <span className="font-medium">Selected Label:</span>{' '}
                    <span className="font-bold capitalize">{modelData.transparency.decision_process.selected_label}</span>
                    {' '}({modelData.transparency.decision_process.confidence * 100}% confidence)
                  </div>
                </div>
              </div>
            )}

            {/* Decision Thresholds (VADER) */}
            {modelData.transparency.decision_thresholds && (
              <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800">
                <h4 className="font-semibold mb-3 text-teal-900 dark:text-teal-100">Decision Thresholds:</h4>
                <div className="space-y-1 text-sm">
                  {Object.entries(modelData.transparency.decision_thresholds).map(([label, threshold]: [string, any]) => (
                    <div key={label} className="flex items-center gap-2">
                      <span className="w-20 capitalize font-medium">{label}:</span>
                      <span className="text-muted-foreground">{threshold}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Analysis</CardTitle>
          <CardDescription>
            Analyze the emotional tone of text using AI models. Choose between VADER (lexicon-based) or TuniBert (transformer-based for Tunisian dialect).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sentiment-text" className="text-sm sm:text-base">Enter text to analyze</Label>
            <Textarea
              id="sentiment-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste text here... e.g., 'I love learning about AI! It's amazing!' or try Tunisian dialect text for TuniBert"
              rows={4}
              className="text-sm sm:text-base resize-y"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="model-select" className="text-sm sm:text-base">Select Model</Label>
            <select
              id="model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as 'vader' | 'tunibert' | 'both')}
              className="w-full px-3 py-2 border rounded-md bg-background text-sm sm:text-base"
            >
              <option value="vader">VADER + TextBlob (Lexicon-based)</option>
              <option value="tunibert">TuniBert (Fine-tuned BERT for Tunisian Dialect)</option>
              <option value="both">Compare Both Models</option>
            </select>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {selectedModel === 'vader' && 'Fast lexicon-based analysis using word dictionaries'}
              {selectedModel === 'tunibert' && 'Deep learning transformer model fine-tuned on Tunisian dialect (may take longer to load on first use)'}
              {selectedModel === 'both' && 'Compare results from both models side-by-side'}
            </p>
          </div>

          <Button onClick={handleAnalyze} disabled={loading || !text.trim()} className="w-full sm:w-auto">
            {loading ? 'Analyzing...' : 'Analyze Sentiment'}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.models ? (
              // Dual model comparison
              <div className="space-y-6">
                {result.comparison && (
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-semibold mb-2">Model Comparison</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">VADER: </span>
                        <span className="font-semibold capitalize">{result.comparison.vader_sentiment}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">TuniBert: </span>
                        <span className="font-semibold capitalize">{result.comparison.tunibert_sentiment}</span>
                      </div>
                    </div>
                    {result.comparison.agreement !== null && (
                      <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">Agreement: </span>
                        <span className={result.comparison.agreement ? 'text-green-600 dark:text-green-400 font-semibold' : 'text-orange-600 dark:text-orange-400 font-semibold'}>
                          {result.comparison.agreement ? '✓ Models agree' : '⚠ Models disagree'}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3 text-lg">VADER + TextBlob</h3>
                    {renderSingleModelResult(result.models.vader, 'VADER')}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3 text-lg">TuniBert</h3>
                    {renderSingleModelResult(result.models.tunibert, 'TuniBert')}
                  </div>
                </div>
              </div>
            ) : (
              // Single model result
              renderSingleModelResult(result, selectedModel === 'vader' ? 'VADER' : 'TuniBert')
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
