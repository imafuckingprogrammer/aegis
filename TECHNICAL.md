# Technical Documentation

## System Architecture

### Overview

The Emergency AI Assistant uses a hybrid intelligence system combining:
1. **Verified Content Layer**: Fast keyword-based search through curated emergency protocols
2. **AI Layer**: Phi-3-mini model for contextual responses with injected verified content

### Data Flow

```
┌─────────────┐
│ User Input  │
└──────┬──────┘
       │
       ▼
┌──────────────────────┐
│ Keyword Extraction   │
│ (utils/verified.js)  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Search Verified DB   │
│ Score all entries    │
└──────┬───────────────┘
       │
       ├─── Score ≥ 2 ──────► Return Verified (✓ Badge)
       │
       └─── Score < 2 ──────► Get Top 3 Related
                               │
                               ▼
                       ┌───────────────────┐
                       │ Inject into       │
                       │ System Prompt     │
                       └─────┬─────────────┘
                             │
                             ▼
                       ┌───────────────────┐
                       │ AI Generation     │
                       │ (streaming)       │
                       └─────┬─────────────┘
                             │
                             ▼
                       Return AI (⚠️ Badge)
```

## Component Details

### 1. useAI Hook (`src/hooks/useAI.js`)

**Responsibilities:**
- Initialize MLC Engine with Phi-3-mini model
- Track download progress
- Handle streaming responses
- Manage model state

**Key Functions:**

```javascript
generateResponse(messages, onChunk, systemPrompt)
```
- `messages`: Chat history array
- `onChunk`: Callback for each streamed token
- `systemPrompt`: Optional prompt with injected context

**Model Configuration:**
```javascript
{
  model: "Phi-3-mini-4k-instruct-q4f16_1-MLC",
  temperature: 0.25,        // Low for consistency
  max_tokens: 250,          // Keep responses concise
  stream: true              // Enable streaming
}
```

**Progress Tracking:**
```javascript
initProgressCallback: (progress) => {
  percent: progress.progress * 100,
  loaded: progress.progress,
  total: 1,
  text: progress.text
}
```

### 2. Verified Content System (`src/utils/verifiedContent.js`)

**Keyword Extraction:**
```javascript
extractKeywords(question)
  ↓
1. Convert to lowercase
2. Remove punctuation
3. Split on whitespace
4. Filter stop words ("a", "the", "is", etc.)
5. Filter words < 3 chars
```

**Scoring Algorithm:**
```javascript
for each verified entry:
  score = 0

  for each user keyword:
    if keyword matches entry.keywords:
      score += 2  // Strong match

    if keyword in entry.title:
      score += 1  // Weaker match

  if score > 0:
    add to results

Sort by score descending
```

**Match Thresholds:**
- Score ≥ 2: Return verified content immediately
- Score ≥ 1: Include in AI context
- Score < 1: Generic AI response

**Context Formatting:**
```javascript
formatContextForAI(entries)
  ↓
"**Title** (Verified - Source):
Protocol text

---

**Title 2** (Verified - Source 2):
Protocol text 2"
```

### 3. ChatInterface Component (`src/components/ChatInterface.jsx`)

**Message Flow:**

1. User submits question
2. Add user message to state
3. Search verified content
4. If verified match:
   - Create assistant message with `verified: true`
   - Add to state immediately
5. If no match:
   - Create assistant message with `streaming: true`
   - Call `generateResponse` with:
     - Chat history (last 4 messages)
     - Current question
     - System prompt with injected context
   - Update message content on each chunk
   - Set `streaming: false` when complete

**Message Object Schema:**
```javascript
{
  role: 'user' | 'assistant',
  content: string,
  verified: boolean,
  source?: string,
  timestamp: Date,
  streaming?: boolean
}
```

### 4. LoadingScreen Component

**States:**
1. **Downloading**: Show progress bar, percentage, status text
2. **Error**: Show error message and retry button
3. **Complete**: Auto-transition to chat interface

**Progress Calculation:**
```javascript
percent = progress.progress * 100
// progress.progress is 0.0 to 1.0
```

## Model Details

### Phi-3-mini Specifications

- **Size**: 3.8B parameters
- **Download**: ~2.3GB (quantized to 4-bit)
- **Context**: 4k tokens
- **Quantization**: q4f16_1 (4-bit weights, 16-bit activations)

### Why Phi-3-mini?

1. **Small enough**: Runs in browser (2.3GB)
2. **Smart enough**: Handles emergency guidance well
3. **Fast enough**: 1-3 second responses
4. **Microsoft-backed**: Well-maintained, reliable

### Performance

**First Load:**
- Download: 1-3 minutes (2.3GB @ 10-20 Mbps)
- Initialization: 5-10 seconds
- Total: ~2-4 minutes

**Subsequent Loads:**
- Cache lookup: <1 second
- Initialization: 2-3 seconds
- Total: ~3 seconds

**Response Times:**
- Verified content: <100ms
- AI generation: 1-3 seconds (streaming)
- Token generation: ~10-20 tokens/second

## Browser Compatibility

### WebGPU Support (Optimal)

- Chrome 113+
- Edge 113+
- Safari 18+
- Opera 99+

**Check:**
```javascript
if ('gpu' in navigator) {
  // WebGPU supported
}
```

### WebAssembly Fallback

For browsers without WebGPU, web-llm falls back to WASM:
- Slower (5-10x)
- Still functional
- More memory intensive

## Storage & Caching

### IndexedDB Structure

Web-llm automatically manages caching in IndexedDB:

```
Database: "web-llm-cache"

ObjectStore: "models"
  - Key: model name
  - Value: binary model data (chunks)

ObjectStore: "metadata"
  - Key: model name
  - Value: { version, size, timestamp }
```

### Cache Size

- Phi-3-mini: ~2.3GB
- App bundle: ~2MB
- Total: ~2.3GB persistent storage

### Cache Invalidation

Cache persists until:
1. User clears browser data
2. Model version updates
3. Manual cache clear

## Security Considerations

### Client-Side Only

- No data sent to servers
- All processing in browser
- No API keys needed
- No telemetry

### CORS Requirements

Web-llm requires CORS headers for SharedArrayBuffer:

```http
Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Opener-Policy: same-origin
```

**Why?** SharedArrayBuffer requires cross-origin isolation for security.

### Data Privacy

- Messages never leave browser
- No logging or tracking
- Verified content is static JSON
- Model runs locally

## Performance Optimization

### 1. Message Chunking

Keep chat history small:
```javascript
const chatHistory = messages.slice(-4)
// Only last 4 messages + current
```

### 2. Context Size

Limit injected context:
```javascript
relatedEntries.slice(0, 2)
// Max 2 verified entries (~1-2k tokens)
```

### 3. Streaming

Stream responses for better perceived performance:
```javascript
for await (const chunk of completion) {
  onChunk(chunk)  // Update UI immediately
}
```

### 4. Auto-scroll Optimization

Use `scrollIntoView` with smooth behavior:
```javascript
bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
```

### 5. Lazy Imports

Verified content loads with app bundle (small):
```javascript
import verifiedData from '../data/verified.json'
```

## Testing Checklist

### Functional Tests

- [ ] Model downloads on first visit
- [ ] Progress indicator shows accurate progress
- [ ] Model loads from cache on subsequent visits
- [ ] Verified content returns instantly
- [ ] AI responses stream correctly
- [ ] Badges display correctly (verified vs AI)
- [ ] Offline mode works after model cached
- [ ] Online/offline indicator updates
- [ ] Error states display properly
- [ ] Retry button works on errors

### Browser Tests

- [ ] Chrome 113+
- [ ] Edge 113+
- [ ] Safari 18+
- [ ] Firefox (if WebGPU available)

### Device Tests

- [ ] Desktop (8GB+ RAM)
- [ ] Laptop (8GB+ RAM)
- [ ] Tablet (4GB+ RAM, may be slow)

### Network Tests

- [ ] Fast connection (>10 Mbps)
- [ ] Slow connection (<5 Mbps)
- [ ] Offline after cache
- [ ] Network interruption during download

### Content Tests

Verified content should match:
- [ ] "earthquake" → Earthquake Safety
- [ ] "cpr" → CPR Basics
- [ ] "fire" → Fire Safety
- [ ] "choking" → Choking Relief
- [ ] "burn" → Burn First Aid

AI with context:
- [ ] "what if earthquake while driving" → Should inject earthquake content
- [ ] "severe burn treatment" → Should inject burn content

## Deployment Configurations

### Vercel

`vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [/* CORS headers */]
}
```

### Netlify

`netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[headers]]
  for = "/*"
  [headers.values]
    Cross-Origin-Embedder-Policy = "require-corp"
    Cross-Origin-Opener-Policy = "same-origin"
```

### GitHub Pages

Requires manual header setup (not recommended).

## Troubleshooting

### "SharedArrayBuffer is not defined"

**Cause:** Missing CORS headers

**Fix:** Add required headers to hosting config

### "Out of memory"

**Cause:** Browser running out of RAM

**Fix:**
- Close other tabs
- Use device with 8GB+ RAM
- Try incognito mode (fresh browser state)

### "Model failed to load"

**Cause:** Network interruption during download

**Fix:**
- Clear IndexedDB
- Retry download
- Check network stability

### Slow AI responses

**Cause:** WebAssembly fallback (no WebGPU)

**Fix:**
- Use WebGPU-compatible browser
- Update browser to latest version
- Check GPU drivers

## Future Enhancements

### Potential Improvements

1. **Service Worker**: True PWA with offline install
2. **Voice Input**: Speech-to-text for hands-free
3. **Multi-language**: i18n for verified content
4. **Image Support**: Recognize injuries via camera
5. **Location Services**: Nearest hospital/shelter
6. **Model Upgrade**: Larger model for better responses
7. **RAG Enhancement**: Vector embeddings for better search

### Technical Debt

- Add unit tests
- Add E2E tests (Playwright)
- Add TypeScript
- Improve accessibility (ARIA labels)
- Add analytics (privacy-preserving)
