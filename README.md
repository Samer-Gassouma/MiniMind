# MiniMind - AI Learning Platform

An educational AI platform that allows students to discover and experiment with artificial intelligence concepts including chatbots, sentiment analysis, and image recognition.

## 📊 Presentation Slides

Presentation slides for the challenge submission are available in the `presentation/` directory using [Slidev](https://sli.dev).

To view the presentation:
```bash
cd presentation
npm run dev
```

To export to PDF:
```bash
cd presentation
npm run export
```

The presentation includes:
- Objectives and goals
- Platform operation and features
- Technical architecture
- Results and achievements

## Features

- **AI Chat Assistant**: Interactive chatbot that explains AI concepts with educational responses
- **Sentiment Analysis**: Analyze the emotional tone of text using VADER and TextBlob
- **Image Classification**: Upload and analyze images to learn about computer vision

## Tech Stack

### Backend
- Python 3.13
- FastAPI
- VADER Sentiment Analyzer
- TextBlob
- Pillow (for image processing)

### Frontend
- Next.js 16 (with App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate a virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
python -m textblob.download_corpora
```

4. Start the backend server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /health` - Check API status

### Chat
- `POST /api/chat` - Send a message to the AI chatbot
  - Body: `{ "message": "string", "conversation_history": [] }`

### Sentiment Analysis
- `POST /api/sentiment` - Analyze text sentiment
  - Body: `{ "text": "string" }`

### Image Classification
- `POST /api/image/classify` - Analyze an image
  - Body: FormData with `file` field

## Project Structure

```
chall_mind/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── venv/               # Virtual environment
├── frontend/
│   ├── app/                # Next.js app directory
│   ├── components/         # React components
│   ├── lib/               # Utility functions and API client
│   └── package.json       # Node.js dependencies
└── README.md
```

## AI Models Used

1. **Chatbot**: Rule-based keyword matching system with educational responses
2. **Sentiment Analysis**: 
   - **VADER + TextBlob**: Lexicon-based sentiment analysis (always available)
   - **TuniBert**: Fine-tuned BERT model for Tunisian dialect sentiment analysis (requires PyTorch)
3. **Image Analysis**: Basic pixel-level analysis (color, dimensions, aspect ratio)

### TuniBert Model

TuniBert is a fine-tuned BERT model specifically trained on Tunisian dialect text from the [AhmedBou/Tunisian-Dialect-Corpus](https://huggingface.co/AhmedBou/Tunisian-Dialect-Corpus) dataset. 

**Model Labels:**
- `LABEL_0`: Neutral
- `LABEL_1`: Positive  
- `LABEL_2`: Negative

**Note**: TuniBert requires PyTorch to be properly installed. The model will be downloaded from Hugging Face on first use, which may take some time depending on your internet connection.

## Educational Value

Each feature includes:
- Real-time explanations of how the AI works
- Model information and methodology
- Educational notes about the underlying technology
- Interactive demonstrations

## Development

### Backend Development
The backend uses FastAPI with automatic API documentation available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Development
The frontend uses Next.js with:
- TypeScript for type safety
- shadcn/ui for consistent UI components
- Tailwind CSS for styling

## Notes

- The backend must be running for the frontend to work properly
- Image classification uses basic analysis due to disk space constraints
- For production, consider using more advanced models like MobileNet or ResNet for image classification
- **TuniBert Model**: Requires PyTorch to be properly installed. If you encounter errors loading TuniBert, ensure PyTorch is correctly installed:
  ```bash
  pip install torch --index-url https://download.pytorch.org/whl/cpu
  ```
  The model will be automatically downloaded from Hugging Face on first use.

