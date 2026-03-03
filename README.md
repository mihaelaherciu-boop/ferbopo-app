# FERBOPO PWA — Deployment Guide

A Progressive Web App (PWA) for the FERBOPO ERA Chair project at ULBS Sibiu.
Built with React + Vite. Installable on any smartphone.

---

## 🚀 Deploy to Vercel (Recommended — Free)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up (free).

### Step 2 — Upload this project to GitHub
1. Go to https://github.com/new
2. Name the repository: `ferbopo-app`
3. Click **"Create repository"**
4. Upload all files from this folder using the GitHub web interface
   (drag & drop the entire folder contents)

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click **"Add New Project"**
3. Select the `ferbopo-app` repository
4. Vercel auto-detects Vite — just click **"Deploy"**
5. Done! Your app is live at: `https://ferbopo-app.vercel.app`

---

## 📱 How users install it on their phone

### Android (Chrome)
1. Open the app URL in Chrome
2. Tap the **⋮ menu** → "Add to Home Screen"
3. Tap "Install" — the app appears on the home screen

### iPhone / iPad (Safari)
1. Open the app URL in Safari
2. Tap the **Share button** (box with arrow)
3. Scroll down → tap **"Add to Home Screen"**
4. Tap "Add" — the app appears on the home screen

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start dev server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
ferbopo-pwa/
├── public/
│   ├── favicon.svg          # Browser tab icon
│   ├── apple-touch-icon.png # iPhone home screen icon
│   └── icons/
│       ├── icon-192.png     # Android icon
│       └── icon-512.png     # Android splash icon
├── src/
│   ├── main.jsx             # React entry point
│   └── App.jsx              # Full app (all 7 screens)
├── index.html               # HTML shell
├── vite.config.js           # Vite + PWA configuration
├── vercel.json              # Vercel routing config
└── package.json             # Dependencies
```

---

## 🔧 Customization

To update content, edit `src/App.jsx`:
- **Events**: update the `events` array
- **News**: update the `news` array
- **Team**: update the `team` array
- **Results**: update the `results` array

After editing, commit to GitHub → Vercel auto-redeploys in ~30 seconds.

---

## 📋 Tech Stack
- React 18
- Vite 5
- vite-plugin-pwa (Workbox)
- Deployed on Vercel (free tier)

---

*FERBOPO ERA Chair — Horizon Europe Grant Agreement No. 101184092*
*Lucian Blaga University of Sibiu (ULBS)*
