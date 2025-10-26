# Quick Start Guide

## Running the App Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will open at http://localhost:5173

### 3. First-Time Experience

On first load:
- The Phi-3-mini AI model (~2.3GB) will download
- You'll see a progress indicator showing download status
- This takes 1-3 minutes on a good connection
- The model caches in your browser's IndexedDB

On subsequent loads:
- Model loads from cache in 2-3 seconds
- No re-download needed

### 4. Testing the App

Try these examples:

**Verified Content (Instant Response):**
- "What to do during an earthquake?"
- "How to perform CPR?"
- "First aid for burns"
- "What to do if someone is choking?"

**AI with Context (1-3 second response):**
- "What if I'm on the 50th floor during an earthquake?"
- "How do I treat a burn from boiling water?"
- "What if CPR isn't working?"

**Offline Mode:**
1. Ask a question and get a response
2. Disconnect from internet (turn off WiFi)
3. Refresh the page
4. Notice "Offline" indicator appears
5. Continue asking questions - everything still works!

## Building for Production

```bash
npm run build
```

Output goes to `dist/` directory.

Preview the production build:

```bash
npm run preview
```

## Deploying

### Option 1: Vercel (Recommended)

```bash
npm i -g vercel
vercel deploy
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Option 2: Netlify

1. Build the app: `npm run build`
2. Drag and drop the `dist/` folder to Netlify
3. Done!

### Option 3: GitHub Pages

```bash
npm run build
cd dist
git init
git add -A
git commit -m "Deploy"
git push -f git@github.com:yourusername/yourrepo.git main:gh-pages
```

## Important Notes

### Browser Requirements

The app requires a modern browser with WebGPU support:
- Chrome/Edge 113+
- Safari 18+
- Firefox (experimental)

### CORS Headers (Required for Deployment)

Web LLM requires specific CORS headers. The `vercel.json` file includes these headers automatically for Vercel deployments.

For other hosting providers, add these headers:

```
Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Opener-Policy: same-origin
```

**Netlify**: Add to `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cross-Origin-Embedder-Policy = "require-corp"
    Cross-Origin-Opener-Policy = "same-origin"
```

### Troubleshooting

**Model won't download:**
- Check browser console for errors
- Verify you're using a WebGPU-compatible browser
- Clear browser cache and try again
- Check internet connection

**App loads but AI doesn't respond:**
- Check browser console
- The model might still be loading
- Wait for "Model ready!" message

**"Out of memory" errors:**
- Close other browser tabs
- Restart browser
- Use a device with at least 8GB RAM

## Architecture Overview

```
User Question
    ↓
Search Verified Content (keyword matching)
    ↓
Found strong match? (score ≥ 2)
    ↓ YES                           ↓ NO
Return verified                 Find related content
content instantly               (score ≥ 1)
(green badge)                       ↓
                            Inject into AI prompt
                                    ↓
                            Generate AI response
                            (amber badge)
```

## File Structure

```
src/
├── App.jsx                    # Main app component
├── main.jsx                   # Entry point
├── hooks/
│   ├── useAI.js              # AI model initialization & chat
│   └── useOfflineStatus.js   # Online/offline detection
├── components/
│   ├── ChatInterface.jsx     # Main chat UI
│   ├── MessageList.jsx       # Message display
│   ├── MessageBubble.jsx     # Individual message
│   ├── InputBar.jsx          # User input
│   ├── LoadingScreen.jsx     # Model download UI
│   └── Header.jsx            # App header
├── utils/
│   ├── verifiedContent.js    # Search & context injection
│   └── formatters.js         # Text formatting
├── data/
│   └── verified.json         # 19 emergency scenarios
└── styles/
    └── globals.css           # Tailwind styles
```

## Competition Demo Script

1. **Show loading**: Clear cache, open app, show download progress (~90 sec)
2. **Verified response**: Ask "What to do during earthquake?" → Instant, green badge
3. **AI response**: Ask "What if I'm on 50th floor?" → AI generates with context, amber badge
4. **Offline mode**: Disconnect WiFi, refresh, show it still works
5. **Cache**: Reconnect, refresh, show 3-second load from cache

## Tips for Judging

**What makes this special:**
- Actually works offline (not just a claim)
- Smart hybrid system (verified + AI)
- Progressive download with great UX
- Production-ready, not a prototype
- No backend needed
- Privacy-focused (all client-side)

**Technical highlights:**
- Custom AI integration (not OpenAI API)
- Browser-based ML (WebGPU/WASM)
- IndexedDB caching
- Streaming responses
- Context injection for better AI answers
