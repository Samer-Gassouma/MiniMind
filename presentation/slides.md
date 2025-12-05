---
theme: seriph
background: https://source.unsplash.com/1920x1080/?artificial-intelligence,technology
class: text-center
highlighter: shiki
lineNumbers: false
info: |
  ## MiniMind - AI Learning Platform
  Presentation for AI4GOOD Challenge
drawings:
  persist: false
transition: slide-left
title: MiniMind
mdc: true
---

# MiniMind
## AI Learning Platform

**Discover and experiment with artificial intelligence**

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space for next page <carbon:arrow-right class="inline"/>
  </span>
</div>

<div class="abs-br m-6 flex gap-2">
  <button @click="$slidev.nav.openInEditor()" title="Open in Editor" class="text-xl slidev-icon-btn opacity-50 !border-none !hover:text-white">
    <carbon:edit />
  </button>
</div>

<!--
MiniMind is an educational AI platform designed to help students learn about artificial intelligence through hands-on experimentation.
-->

---
transition: fade-out
---

# Objectives

<div class="grid grid-cols-1 gap-4 pt-4 -mb-6">

<div>

### Main Goal
Enable young people to discover and experience AI in a **simple and interactive way**

</div>

<div>

### Educational Focus
- Show **how AI works** through practical examples
- Allow students to **interact** with AI models
- **Document** decision-making processes and model transparency

</div>

<div>

### Target Audience
- Middle school students
- High school students  
- Beginner programming students

</div>

</div>

<div class="abs-br m-6 flex gap-2">
  <span class="text-sm opacity-50">AI4GOOD Challenge - MiniMind</span>
</div>

<!--
Our main objectives are to make AI accessible and educational. We want students to understand not just what AI does, but how it makes decisions.
-->

---
transition: slide-up
---

# Operation

<div class="grid grid-cols-2 gap-4 pt-4">

<div>

## AI Chat Assistant
- Rule-based educational chatbot
- Explains AI concepts interactively
- Shows keyword matching process

</div>

<div>

## Sentiment Analysis
- **VADER**: Lexicon-based analysis
- **TuniBert**: Transformer model for Tunisian dialect
- Side-by-side model comparison
- Word-level transparency

</div>

<div>

## Image Classification
- Basic image property analysis
- Color and dimension extraction
- Educational explanations

</div>

<div>

## Integration Ready
- Widget mode for embedding
- RESTful API endpoints
- National Challenge compatible

</div>

</div>

<div class="abs-br m-6 flex gap-2">
  <span class="text-sm opacity-50">Three main features with educational focus</span>
</div>

<!--
The platform operates through three main features: chatbot, sentiment analysis, and image classification. Each feature includes educational explanations and transparency features.
-->

---
transition: slide-up
---

# Technical Architecture

<div class="grid grid-cols-2 gap-4 pt-4">

<div>

## Backend
- **FastAPI** (Python)
- Multiple AI models:
  - VADER + TextBlob
  - TuniBert (Fine-tuned BERT)
- Enhanced transparency features
- Integration endpoints

</div>

<div>

## Frontend
- **Next.js 16** with TypeScript
- **shadcn/ui** components
- Mobile-responsive design
- Real-time visualizations

</div>

<div>

## AI Models Used
- **VADER**: Social media sentiment lexicon
- **TuniBert**: Fine-tuned on Tunisian Dialect Corpus
- **TextBlob**: Pattern-based NLP
- Rule-based chatbot

</div>

<div>

## Key Features
- Step-by-step processing visualization
- Word-level sentiment contributions
- Tokenization transparency
- Model comparison mode

</div>

</div>

<!--
Our technical stack combines modern web technologies with accessible AI models. We focus on transparency and education.
-->

---
transition: fade-out
---

# Results & Achievements

<div class="grid grid-cols-1 gap-4 pt-4">

<div class="flex items-center gap-4">

### Functional Prototype
- All three AI features working
- Mobile-responsive interface
- Integration-ready API

</div>

<div class="flex items-center gap-4">

### Educational Value
- Transparent decision-making processes
- Step-by-step explanations
- Model comparison capabilities
- Word-level and token-level analysis

</div>

<div class="flex items-center gap-4">

### Technical Excellence
- Clean architecture (Backend/Frontend separation)
- Type-safe TypeScript implementation
- Comprehensive API documentation
- Widget mode for external integration

</div>

<div class="flex items-center gap-4">

### Challenge Requirements Met
- Browser and mobile accessible
- Educational AI demonstrations
- Documented decision processes
- Integration with National Challenge
- Multiple AI models with transparency

</div>

</div>

<div class="abs-br m-6 flex gap-2">
  <span class="text-sm opacity-50">Ready for demonstration and submission</span>
</div>

<!--
We've successfully created a functional, educational AI platform that meets all challenge requirements. The platform is ready for students to learn and experiment with AI.
-->

---
transition: fade-out
class: text-center
---

# Thank You

<div class="pt-12">
  <span class="text-6xl opacity-50">
    <carbon:logo-github />
  </span>
</div>

<div class="pt-4 text-xl">
  <a href="https://github.com/your-repo/minimind" target="_blank">GitHub Repository</a>
</div>

<div class="pt-4 text-lg opacity-50">
  Questions?
</div>

<div class="abs-br m-6 flex gap-2">
  <span class="text-sm opacity-50">MiniMind - AI Learning Platform</span>
</div>

<!--
Thank you for your attention. The project is available on GitHub and ready for the challenge submission.
-->
