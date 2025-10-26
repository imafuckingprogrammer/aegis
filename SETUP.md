# Setup Instructions

## Adding Your Gemini API Key

### Method 1: Environment Variable (Recommended for deployment)

1. Open `.env` file in the root directory
2. Add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=AIza...your_key_here
   ```
3. Restart the dev server

### Method 2: Direct Code Edit (For quick testing)

Edit `src/App.jsx` line 10:
```javascript
const GEMINI_API_KEY = 'AIza...your_key_here';
```

## Get Your Free Gemini API Key

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

## How It Works

**With API Key + Online:**
- Uses Gemini AI (smart mode)
- Rich structured responses
- Fast and intelligent

**Without API Key OR Offline:**
- Uses local Llama model (downloads automatically)
- Simple chat interface
- Works completely offline

**Offline Model Download:**
- Happens automatically in background
- ~600MB for Llama-3.2-1B
- Shows progress in header
- Cached in browser (IndexedDB)

## Running the App

```bash
# Install dependencies
npm install

# Development
npm run dev

# Production build
npm run build

# Preview production
npm run preview
```

## Deployment

The API key in `.env` will be baked into the build at deploy time. Users won't need to enter anything.

For Vercel:
1. Add environment variable `VITE_GEMINI_API_KEY` in dashboard
2. Deploy

For Netlify:
1. Add environment variable in site settings
2. Deploy

## Service Worker

The app includes a service worker for offline caching:
- Caches the app shell on first visit
- Works offline after first load
- Auto-updates when you deploy new versions
