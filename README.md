# Emergency AI Assistant

An offline-capable emergency AI assistant web application built with React and Phi-3-mini AI model. This MVP provides verified emergency protocols and AI-powered guidance for critical situations.

## Features

- **Offline-First AI**: Uses Phi-3-mini (3.8B) model that downloads once and caches in browser
- **Hybrid Intelligence**: Combines verified emergency protocols with AI responses
- **Verified Content**: 19 curated emergency scenarios from CDC, FEMA, Red Cross, and Mayo Clinic
- **Smart Context Injection**: Relevant verified content is automatically provided to AI
- **Trust Indicators**: Clear badges showing verified vs AI-generated responses
- **Progressive Download**: Clean UI showing download progress on first visit
- **Fully Offline**: Works completely offline after initial model download

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- @mlc-ai/web-llm (Phi-3-mini)
- IndexedDB (automatic via web-llm)

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Modern browser with WebGPU support (Chrome/Edge 113+, Safari 18+)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

**First-time load**: The AI model (~2.3GB) will download and cache. This takes 1-3 minutes on a good connection.

**Subsequent loads**: Model loads from cache in 2-3 seconds.

### Build for Production

```bash
npm run build
```

Build output goes to `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment

Deploy the `dist/` folder to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Push `dist/` to gh-pages branch

The app is 100% static - no backend required.

## How It Works

### Hybrid Response System

1. User asks a question
2. Keyword search through verified content
3. **If strong match found**: Return verified answer instantly (green badge)
4. **If no exact match**:
   - Find related verified content
   - Inject top 2-3 relevant sections into AI system prompt
   - Generate AI response with context (amber badge)

### Verified Content

The app includes 19 emergency scenarios:

- Earthquake, Fire, Flood, Hurricane, Tornado
- CPR, Choking, Bleeding, Burns, Fractures
- Heat Exhaustion, Hypothermia, Poisoning, Snake Bite
- Power Outage, Water Purification, Emergency Supplies
- Severe Weather Prep, Shelter Building, Wound Care

All sourced from:
- CDC Emergency Preparedness
- FEMA
- American Red Cross
- Mayo Clinic
- NOAA

## Demo Flow

1. Clear browser cache
2. Open app - model downloads with progress indicator
3. Ask: "What to do during earthquake?" → Instant verified response
4. Ask: "What if I'm on 50th floor during earthquake?" → AI response with context
5. Disconnect internet → Everything still works
6. Refresh page → Loads from cache in 3 seconds

## Browser Compatibility

**WebGPU Required** (for optimal performance):
- Chrome/Edge 113+
- Safari 18+
- Firefox (experimental)

**Fallback**: WebAssembly (slower but works on older browsers)

## Performance

- Initial download: ~2.3GB (one-time)
- App bundle: ~1-2MB
- Model cache: Persistent in browser
- Response time:
  - Verified content: <100ms
  - AI generation: 1-3 seconds
  - Loads from cache: 2-3 seconds

## Security & Privacy

- 100% client-side - no data sent to servers
- No telemetry or tracking
- Works completely offline
- All processing happens in browser

## License

MIT

## Acknowledgments

- AI Model: Microsoft Phi-3-mini
- Web LLM: MLC AI (@mlc-ai/web-llm)
- Emergency Content: CDC, FEMA, Red Cross, Mayo Clinic
