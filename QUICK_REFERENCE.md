# Quick Reference Card

## 🚀 Essential Commands

```bash
# Development
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
vercel deploy        # Deploy to Vercel
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app orchestrator |
| `src/hooks/useAI.js` | AI model management |
| `src/utils/verifiedContent.js` | Search & context |
| `src/data/verified.json` | Emergency protocols |
| `src/components/ChatInterface.jsx` | Chat logic |

## 🎯 How It Works (30-Second Version)

```
User asks question
    ↓
Search verified.json
    ↓
Found match (score ≥ 2)?
    ↓ YES              ↓ NO
Instant verified    Inject top 2-3 verified
response            entries into AI prompt
(green badge)           ↓
                    AI generates response
                    (amber badge)
```

## 🎪 Demo Script (2 Minutes)

1. **Clear cache** → Open app → Show download progress (90s)
2. **Ask verified**: "earthquake" → Instant green badge
3. **Ask AI**: "50th floor earthquake" → AI amber badge (3s)
4. **Go offline** → Refresh → Still works!
5. **Go online** → Refresh → Loads from cache (3s)

## 🏆 Talking Points

**Innovation:**
- Offline AI in browser (first of its kind for emergencies)
- Hybrid verified + AI (best of both worlds)
- 3.8B param model runs locally

**Technical:**
- WebGPU/WASM (browser-based ML)
- IndexedDB caching
- Streaming responses
- Smart context injection

**UX:**
- Clear trust badges
- Progressive download
- Works completely offline
- Privacy-first (no servers)

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Model won't download | Check WebGPU support, clear cache, retry |
| Out of memory | Close tabs, need 8GB+ RAM |
| Slow responses | Check if using WebGPU (not WASM fallback) |
| Missing CORS headers | Add to deployment config (see vercel.json) |

## 📊 Quick Stats

- **Model**: Phi-3-mini (3.8B params, 2.3GB)
- **First load**: 2-4 minutes
- **Cache load**: 3 seconds
- **Verified response**: <100ms
- **AI response**: 1-3 seconds
- **Storage**: 2.3GB persistent

## 🌐 Browser Support

✅ Chrome 113+, Edge 113+, Safari 18+
⚠️ Firefox (slower, WASM fallback)

## 🔒 Security

- 100% client-side
- No API calls
- No tracking
- Fully offline
- Privacy-first

## 📚 Documentation

- `README.md` - Overview
- `QUICKSTART.md` - Getting started
- `TECHNICAL.md` - Deep dive
- `PROJECT_SUMMARY.md` - Complete overview
- `FILE_STRUCTURE.txt` - File tree

## 🎨 UI Colors

- Emergency Red: `#DC2626`
- Verified Green: `#10B981`
- AI Amber: `#F59E0B`

## 💡 Pro Tips

1. Demo in incognito mode (clean state)
2. Have WiFi toggle ready for offline demo
3. Keep browser console open (shows progress)
4. Prepare questions in advance
5. Explain "one-time download" clearly

## 🚢 Deployment Checklist

- [x] Build succeeds (`npm run build`)
- [x] CORS headers configured
- [x] Environment is production
- [x] Test offline mode
- [x] Verify model caches

## 📞 Quick Help

**Won't build?** Check Node.js version (16+)
**Won't deploy?** Check CORS headers
**Won't load model?** Check browser WebGPU support
**Slow?** Check RAM (need 8GB+)

---

**Most Important**: This is a **production-ready MVP** that actually works offline!
