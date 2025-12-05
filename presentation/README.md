# MiniMind Presentation Slides

Presentation slides for the AI4GOOD Challenge submission using [Slidev](https://sli.dev).

## Content

The presentation includes 5 slides covering:
1. **Title Slide** - Introduction to MiniMind
2. **Objectives** - Main goals and target audience
3. **Operation** - How the platform works (3 main features)
4. **Technical Architecture** - Backend, Frontend, and AI models
5. **Results & Achievements** - What we accomplished
6. **Thank You** - Conclusion slide

## Getting Started

### Prerequisites
- Node.js >= 18.0

### Installation

Dependencies are already installed. If needed:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

This will open the presentation in your browser at `http://localhost:3030`

### Export to PDF

Export the slides to PDF:
```bash
npm run export
```

This will generate a PDF file in the `./slides-export.pdf`

### Export to PNG

Export individual slides as PNG images:
```bash
npm run export -- --format png
```

### Build Static Site

Build as a static web application:
```bash
npm run build
```

## Presentation Controls

- **Space** or **Arrow Right**: Next slide
- **Arrow Left**: Previous slide
- **F**: Fullscreen
- **O**: Overview mode
- **G**: Grid view
- **P**: Presenter mode (with notes)

## Customization

Edit `slides.md` to modify the presentation content. Slidev uses Markdown with frontmatter for configuration.

For more information, visit [Slidev Documentation](https://sli.dev/guide/).
