from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional, List
import io
from PIL import Image
import base64

# Import AI models
from textblob import TextBlob
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

app = FastAPI(title="MiniMind AI API", version="1.0.0")

# CORS middleware for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize sentiment analyzer
sentiment_analyzer = SentimentIntensityAnalyzer()

# Lazy loading for TuniBert model (load only when needed)
tunibert_pipeline = None
tunibert_tokenizer = None
tunibert_model = None

def load_tunibert():
    """Lazy load TuniBert model"""
    global tunibert_pipeline, tunibert_tokenizer, tunibert_model
    if tunibert_pipeline is None:
        try:
            from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
            print("Loading TuniBert model... This may take a moment.")
            tunibert_pipeline = pipeline("text-classification", model="AhmedBou/TuniBert")
            tunibert_tokenizer = AutoTokenizer.from_pretrained("AhmedBou/TuniBert")
            tunibert_model = AutoModelForSequenceClassification.from_pretrained("AhmedBou/TuniBert")
            print("TuniBert model loaded successfully!")
        except Exception as e:
            print(f"Error loading TuniBert model: {str(e)}")
            raise
    return tunibert_pipeline, tunibert_tokenizer, tunibert_model

def map_tunibert_label(label: str) -> str:
    """Map TuniBert labels to readable format"""
    label_mapping = {
        "LABEL_0": "neutral",
        "LABEL_1": "positive",
        "LABEL_2": "negative"
    }
    return label_mapping.get(label, label.lower())

# Request/Response models
class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[dict]] = []

class SentimentRequest(BaseModel):
    text: str
    model: Optional[str] = "vader"  # Options: "vader", "tunibert", "both"

class ImageClassificationRequest(BaseModel):
    image_base64: str

# Simple rule-based chatbot responses
def get_chatbot_response(message: str) -> dict:
    """Simple educational chatbot that explains AI concepts"""
    message_lower = message.lower()
    
    # Educational responses about AI
    if any(word in message_lower for word in ["hello", "hi", "hey", "greetings"]):
        return {
            "response": "Hello! I'm MiniMind, your AI learning assistant. I can help you understand AI concepts like image recognition, sentiment analysis, and chatbots. What would you like to learn about?",
            "explanation": "I recognized a greeting using keyword matching - a simple form of pattern recognition."
        }
    elif any(word in message_lower for word in ["ai", "artificial intelligence", "machine learning"]):
        return {
            "response": "AI (Artificial Intelligence) is the simulation of human intelligence by machines. Machine Learning is a subset of AI where computers learn from data without being explicitly programmed. Would you like to know more about specific AI applications?",
            "explanation": "I matched keywords related to AI concepts and provided educational information."
        }
    elif any(word in message_lower for word in ["image", "picture", "photo", "recognize"]):
        return {
            "response": "Image recognition uses neural networks to identify objects in images. The model analyzes pixel patterns and compares them to learned features. Try uploading an image to see it in action!",
            "explanation": "I identified keywords related to image processing and explained the concept."
        }
    elif any(word in message_lower for word in ["sentiment", "emotion", "feeling", "mood"]):
        return {
            "response": "Sentiment analysis determines the emotional tone of text. It analyzes words, phrases, and context to classify text as positive, negative, or neutral. Try analyzing some text!",
            "explanation": "I detected sentiment-related keywords and provided an explanation of sentiment analysis."
        }
    elif any(word in message_lower for word in ["how", "work", "does"]):
        return {
            "response": "AI models work by processing input data through layers of mathematical operations. They learn patterns from training data and use these patterns to make predictions on new data. Each model has different strengths!",
            "explanation": "I recognized a question about how things work and provided a general explanation."
        }
    elif any(word in message_lower for word in ["thank", "thanks"]):
        return {
            "response": "You're welcome! Feel free to ask more questions about AI. I'm here to help you learn!",
            "explanation": "I recognized a thank you message and responded appropriately."
        }
    else:
        return {
            "response": "That's an interesting question! AI works by finding patterns in data. Try asking about specific AI topics like 'image recognition', 'sentiment analysis', or 'how AI works'. I can also help you experiment with these concepts!",
            "explanation": "I didn't find a specific match, so I provided a general educational response about AI."
        }

@app.get("/")
async def root():
    return {
        "message": "MiniMind AI API",
        "version": "1.0.0",
        "endpoints": {
            "chat": "/api/chat",
            "sentiment": "/api/sentiment",
            "image": "/api/image/classify",
            "health": "/health",
            "integration": "/api/integration",
            "models": "/api/models/info"
        }
    }

@app.get("/api/integration")
async def integration_info():
    """Integration endpoint for National Challenge application"""
    return {
        "service": "MiniMind AI",
        "version": "1.0.0",
        "integration_type": "widget",
        "widget_url": "http://localhost:3000/widget",
        "api_base_url": "http://localhost:8000",
        "available_features": {
            "chat": {
                "endpoint": "/api/chat",
                "method": "POST",
                "description": "Educational AI chatbot"
            },
            "sentiment": {
                "endpoint": "/api/sentiment",
                "method": "POST",
                "description": "Sentiment analysis with VADER and TuniBert models"
            },
            "image": {
                "endpoint": "/api/image/classify",
                "method": "POST",
                "description": "Image analysis and classification"
            }
        },
        "embed_code": "<iframe src='http://localhost:3000/widget' width='100%' height='600' frameborder='0'></iframe>",
        "documentation": "https://github.com/your-repo/minimind"
    }

@app.get("/api/models/info")
async def models_info():
    """Detailed information about AI models, data sources, and training methodology"""
    return {
        "models": {
            "chatbot": {
                "type": "Rule-based keyword matching",
                "method": "Pattern recognition and keyword matching",
                "training_data": "Predefined educational responses",
                "data_source": "Curated educational content about AI",
                "limitations": "Limited to predefined responses, no learning capability",
                "educational_value": "Demonstrates basic pattern matching used in early chatbots"
            },
            "vader": {
                "type": "VADER (Valence Aware Dictionary and sEntiment Reasoner)",
                "method": "Lexicon-based sentiment analysis",
                "training_data": "Social media text, news headlines, product reviews",
                "data_source": "CJ Hutto and Eric Gilbert (2014) - VADER: A Parsimonious Rule-based Model for Sentiment Analysis of Social Media Text",
                "dataset_size": "~7,500 lexical features",
                "limitations": "May struggle with sarcasm, context-dependent sentiment, and non-English text",
                "educational_value": "Shows how word dictionaries and rule-based systems work for sentiment analysis"
            },
            "textblob": {
                "type": "TextBlob",
                "method": "Pattern matching and Naive Bayes classifier",
                "training_data": "Movie reviews dataset",
                "data_source": "NLTK corpus and pattern library",
                "limitations": "Less accurate than deep learning models, requires English text",
                "educational_value": "Demonstrates traditional NLP approaches before deep learning"
            },
            "tunibert": {
                "type": "TuniBert (Fine-tuned BERT)",
                "method": "Transformer-based neural network",
                "training_data": "Tunisian Dialect Corpus",
                "data_source": "AhmedBou/Tunisian-Dialect-Corpus from Hugging Face",
                "model_architecture": "BERT-base fine-tuned on Tunisian dialect",
                "labels": {
                    "LABEL_0": "Neutral",
                    "LABEL_1": "Positive",
                    "LABEL_2": "Negative"
                },
                "training_methodology": "Fine-tuning pre-trained BERT model on Tunisian dialect text",
                "limitations": "Optimized for Tunisian dialect, may perform differently on other Arabic dialects",
                "educational_value": "Demonstrates transfer learning and fine-tuning of transformer models",
                "credits": "Model by Ahmed Bou (Master's thesis work)"
            },
            "image_classification": {
                "type": "Basic image analysis",
                "method": "Pixel-level color and dimension analysis",
                "training_data": "None (rule-based)",
                "data_source": "Direct pixel analysis",
                "limitations": "No object recognition, only basic properties (color, size, aspect ratio)",
                "educational_value": "Shows basic image processing before using neural networks",
                "future_improvement": "Could use MobileNet or ResNet for actual object classification"
            }
        },
        "data_sources": {
            "vader": "https://github.com/cjhutto/vaderSentiment",
            "textblob": "https://textblob.readthedocs.io/",
            "tunibert": "https://huggingface.co/AhmedBou/TuniBert",
            "tunisian_corpus": "https://huggingface.co/datasets/AhmedBou/Tunisian-Dialect-Corpus"
        },
        "decision_making_process": {
            "chatbot": [
                "1. Convert input to lowercase",
                "2. Check for keyword matches",
                "3. Return predefined educational response",
                "4. Provide explanation of matching process"
            ],
            "sentiment_vader": [
                "1. Tokenize text into words",
                "2. Check each word against sentiment lexicon",
                "3. Apply grammatical rules (negation, intensifiers)",
                "4. Calculate compound score",
                "5. Classify as positive/negative/neutral based on thresholds"
            ],
            "sentiment_tunibert": [
                "1. Tokenize text using BERT tokenizer",
                "2. Convert tokens to input IDs and attention masks",
                "3. Pass through BERT transformer layers",
                "4. Apply classification head",
                "5. Get probability scores for each label",
                "6. Select label with highest probability"
            ],
            "image_analysis": [
                "1. Load image and convert to RGB",
                "2. Extract pixel data",
                "3. Calculate average RGB values",
                "4. Determine dominant color",
                "5. Calculate aspect ratio",
                "6. Classify shape based on dimensions"
            ]
        }
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "minimind-api"}

@app.post("/api/chat")
async def chat(request: ChatRequest):
    """Chatbot endpoint with educational responses"""
    try:
        response_data = get_chatbot_response(request.message)
        
        return {
            "response": response_data["response"],
            "explanation": response_data["explanation"],
            "model_info": {
                "type": "Rule-based chatbot",
                "method": "Keyword matching and pattern recognition",
                "educational_note": "This is a simple chatbot. Advanced chatbots use neural networks like GPT to generate more natural responses."
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing chat: {str(e)}")

@app.post("/api/sentiment")
async def analyze_sentiment(request: SentimentRequest):
    """Sentiment analysis endpoint with multiple model support and enhanced transparency"""
    try:
        model_type = request.model.lower() if request.model else "vader"
        results = {}
        
        # VADER + TextBlob analysis
        if model_type in ["vader", "both"]:
            vader_scores = sentiment_analyzer.polarity_scores(request.text)
            blob = TextBlob(request.text)
            textblob_polarity = blob.sentiment.polarity
            textblob_subjectivity = blob.sentiment.subjectivity
            
            compound = vader_scores['compound']
            if compound >= 0.05:
                sentiment_label = "positive"
            elif compound <= -0.05:
                sentiment_label = "negative"
            else:
                sentiment_label = "neutral"
            
            # Enhanced transparency: word-level analysis
            words = blob.words
            word_sentiments = []
            for word in words[:20]:  # Limit to first 20 words for performance
                word_blob = TextBlob(word)
                word_polarity = word_blob.sentiment.polarity
                if abs(word_polarity) > 0.1:  # Only show words with significant sentiment
                    word_sentiments.append({
                        "word": str(word),
                        "polarity": round(word_polarity, 3),
                        "contribution": "positive" if word_polarity > 0 else "negative"
                    })
            
            results["vader"] = {
                "sentiment": sentiment_label,
                "scores": {
                    "positive": round(vader_scores['pos'], 3),
                    "negative": round(vader_scores['neg'], 3),
                    "neutral": round(vader_scores['neu'], 3),
                    "compound": round(compound, 3),
                    "polarity": round(textblob_polarity, 3),
                    "subjectivity": round(textblob_subjectivity, 3)
                },
                "model_info": {
                    "type": "VADER + TextBlob",
                    "method": "Lexicon-based sentiment analysis",
                    "educational_note": "VADER uses a dictionary of words with sentiment scores. TextBlob uses pattern matching. Both analyze word meanings and context."
                },
                "explanation": f"The text is classified as {sentiment_label} with a compound score of {round(compound, 3)}. Positive words contribute positively, negative words contribute negatively.",
                "transparency": {
                    "processing_steps": [
                        "1. Text tokenization: Split text into individual words",
                        "2. Lexicon lookup: Check each word against sentiment dictionary",
                        "3. Rule application: Apply grammatical rules (negation, intensifiers)",
                        "4. Score calculation: Combine individual word scores",
                        "5. Classification: Determine overall sentiment based on compound score"
                    ],
                    "word_contributions": word_sentiments,
                    "decision_thresholds": {
                        "positive": "Compound score >= 0.05",
                        "negative": "Compound score <= -0.05",
                        "neutral": "-0.05 < Compound score < 0.05"
                    }
                }
            }
        
        # TuniBert analysis
        if model_type in ["tunibert", "both"]:
            try:
                pipeline, tokenizer, model = load_tunibert()
                tunibert_result = pipeline(request.text)
                
                # Handle both single result and list results
                if isinstance(tunibert_result, list):
                    tunibert_result = tunibert_result[0]
                
                label = tunibert_result['label']
                score = tunibert_result['score']
                sentiment = map_tunibert_label(label)
                
                # Enhanced transparency: tokenization visualization
                tokens = tokenizer.tokenize(request.text)
                token_ids = tokenizer.convert_tokens_to_ids(tokens)
                
                # Get all label scores for comparison (try to get full probabilities)
                label_scores = {
                    "neutral": 0.0,
                    "positive": 0.0,
                    "negative": 0.0
                }
                
                # Try to get probabilities for all labels
                try:
                    # Use pipeline with return_all_scores if available
                    all_scores = pipeline(request.text, return_all_scores=True)
                    if isinstance(all_scores, list) and len(all_scores) > 0:
                        for item in all_scores[0]:
                            mapped_label = map_tunibert_label(item['label'])
                            label_scores[mapped_label] = round(item['score'], 3)
                    else:
                        # Fallback: use the main score for the predicted label
                        label_scores[sentiment] = round(score, 3)
                        # Distribute remaining probability
                        remaining = (1.0 - score) / 2.0
                        for key in label_scores:
                            if key != sentiment:
                                label_scores[key] = round(remaining, 3)
                except Exception as e:
                    # Fallback: use the main score for the predicted label
                    label_scores[sentiment] = round(score, 3)
                    # Distribute remaining probability
                    remaining = (1.0 - score) / 2.0
                    for key in label_scores:
                        if key != sentiment:
                            label_scores[key] = round(remaining, 3)
                
                results["tunibert"] = {
                    "sentiment": sentiment,
                    "scores": {
                        "confidence": round(score, 3),
                        **label_scores
                    },
                    "model_info": {
                        "type": "TuniBert (Fine-tuned BERT)",
                        "method": "Transformer-based neural network fine-tuned on Tunisian dialect",
                        "educational_note": "TuniBert is a BERT model fine-tuned on Tunisian dialect text. It uses deep learning transformers to understand context and meaning. This model was trained on the AhmedBou/Tunisian-Dialect-Corpus dataset."
                    },
                    "explanation": f"The text is classified as {sentiment} with {round(score * 100, 1)}% confidence. TuniBert uses transformer architecture to understand context and dialect-specific expressions.",
                    "transparency": {
                        "processing_steps": [
                            "1. Tokenization: Split text into subword tokens using BERT tokenizer",
                            "2. Encoding: Convert tokens to numerical IDs",
                            "3. Embedding: Convert token IDs to dense vector representations",
                            "4. Transformer layers: Process through 12 BERT transformer layers",
                            "5. Attention mechanism: Model learns which tokens are important",
                            "6. Classification head: Final layer outputs probabilities for each label",
                            "7. Decision: Select label with highest probability"
                        ],
                        "tokenization": {
                            "original_text": request.text,
                            "tokens": tokens[:50],  # Limit to first 50 tokens
                            "token_count": len(tokens),
                            "special_tokens": ["[CLS]", "[SEP]", "[PAD]", "[UNK]"]
                        },
                        "model_architecture": {
                            "base_model": "BERT-base",
                            "layers": 12,
                            "attention_heads": 12,
                            "hidden_size": 768,
                            "fine_tuned_on": "Tunisian Dialect Corpus"
                        },
                        "decision_process": {
                            "input": request.text,
                            "tokens_processed": len(tokens),
                            "label_probabilities": label_scores,
                            "selected_label": sentiment,
                            "confidence": round(score, 3)
                        }
                    }
                }
            except Exception as e:
                results["tunibert"] = {
                    "error": f"Failed to load TuniBert model: {str(e)}",
                    "model_info": {
                        "type": "TuniBert (Fine-tuned BERT)",
                        "method": "Transformer-based neural network",
                        "educational_note": "TuniBert requires downloading the model from Hugging Face. If this is the first use, it may take time to download."
                    }
                }
        
        # Return appropriate format based on model type
        if model_type == "both":
            return {
                "text": request.text,
                "models": results,
                "comparison": {
                    "vader_sentiment": results.get("vader", {}).get("sentiment", "N/A"),
                    "tunibert_sentiment": results.get("tunibert", {}).get("sentiment", "N/A"),
                    "agreement": results.get("vader", {}).get("sentiment") == results.get("tunibert", {}).get("sentiment") if "vader" in results and "tunibert" in results else None
                }
            }
        else:
            # Return single model result in original format for backward compatibility
            result = results.get(model_type, results.get("vader", {}))
            response = {
                "text": request.text,
                "sentiment": result.get("sentiment", "unknown"),
                "scores": result.get("scores", {}),
                "model_info": result.get("model_info", {}),
                "explanation": result.get("explanation", ""),
            }
            # Include transparency if available
            if "transparency" in result:
                response["transparency"] = result["transparency"]
            # Include error if present
            if "error" in result:
                response["error"] = result["error"]
            return response
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing sentiment: {str(e)}")

@app.post("/api/image/classify")
async def classify_image(file: UploadFile = File(...)):
    """Image classification endpoint"""
    try:
        # Read image
        image_data = await file.read()
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Get image properties
        width, height = image.size
        format_type = image.format or "Unknown"
        
        # Simple image analysis (without heavy ML models due to disk space)
        # In a full implementation, you'd use a pre-trained model like MobileNet or ResNet
        # For now, we'll provide educational information about the image
        
        # Basic color analysis
        pixels = list(image.getdata())
        avg_red = sum(p[0] for p in pixels) / len(pixels)
        avg_green = sum(p[1] for p in pixels) / len(pixels)
        avg_blue = sum(p[2] for p in pixels) / len(pixels)
        
        # Determine dominant color
        if avg_red > avg_green and avg_red > avg_blue:
            dominant_color = "reddish"
        elif avg_green > avg_red and avg_green > avg_blue:
            dominant_color = "greenish"
        elif avg_blue > avg_red and avg_blue > avg_green:
            dominant_color = "bluish"
        else:
            dominant_color = "balanced"
        
        # Simple shape detection based on aspect ratio
        aspect_ratio = width / height
        if abs(aspect_ratio - 1.0) < 0.1:
            shape_hint = "square"
        elif aspect_ratio > 1.2:
            shape_hint = "landscape (wide)"
        elif aspect_ratio < 0.8:
            shape_hint = "portrait (tall)"
        else:
            shape_hint = "rectangular"
        
        return {
            "image_info": {
                "width": width,
                "height": height,
                "format": format_type,
                "aspect_ratio": round(aspect_ratio, 2),
                "shape": shape_hint
            },
            "analysis": {
                "dominant_color": dominant_color,
                "average_rgb": {
                    "red": round(avg_red),
                    "green": round(avg_green),
                    "blue": round(avg_blue)
                }
            },
            "model_info": {
                "type": "Basic image analysis",
                "method": "Pixel-level color and dimension analysis",
                "educational_note": "Full image classification uses Convolutional Neural Networks (CNNs) that detect edges, shapes, and patterns. Models like MobileNet or ResNet are trained on millions of images to recognize objects."
            },
            "explanation": f"The image is {width}x{height} pixels with a {dominant_color} color scheme. A full AI model would analyze patterns, edges, and textures to identify specific objects or scenes."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

