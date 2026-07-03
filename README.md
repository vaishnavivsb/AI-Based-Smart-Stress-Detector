 Smart Stress Detector

A wellness demo app that infers your stress level in real time — not from what you type, but from how you type. It analyzes keystroke rhythm and pacing, compares it to your personal baseline, and responds with an empathetic AI companion or a guided relaxation panel when it detects elevated stress.


⚠️ Disclaimer: This is a demonstration/portfolio project, not a medical or diagnostic tool. It should never be used as a substitute for professional mental health support.




✨ Features


Real-time typing analysis — tracks keystroke timing, pause variability, and words-per-minute as you type
Personal baseline calibration — learns your normal typing rhythm before making any judgments
Live stress scoring — a 0–100 score and Low / Normal / High level, updated as you type
Stress trend dashboard — a live-updating chart of your last 20 readings, plus average/peak/status stats
AI wellness companion — a Gemini-powered chatbot that activates automatically during high-stress moments
Guided relaxation panel — breathing exercise animation and relaxing music links
Zero build step — runs directly in the browser via ES modules and an import map, no bundler required



🛠️ Tech Stack

TechnologyPurposeReact 19UI components and state managementRechartsStress trend chart@google/genaiGemini API integration for the AI companionTailwind CSS (CDN)Stylingesm.shCDN delivery of ES modules straight to the browser

No build tools, no npm install, no bundler — everything loads natively via <script type="module"> and an import map.


📁 Project Structure

.
├── index.html              # Entry point, loads Tailwind + import map
├── index.js                # Bootstraps React into #root
├── App.js                  # Top-level state and layout
├── constants.js             # Shared colors, icons, AI system prompt
├── types.js                 # Shared constants (StressLevel) + JSDoc types
├── components/
│   ├── Login.js              # Simple name/email entry screen
│   ├── TypingMonitor.js      # Keystroke tracking + stress analysis engine
│   ├── StressIndicator.js    # Current score/level display
│   ├── StressDashboard.js    # Trend chart + stats
│   ├── ChatArea.js           # AI companion chat interface
│   └── RelaxationPanel.js    # Breathing exercise + music links
└── services/
    └── geminiService.js      # Gemini API wrapper


🚀 Getting Started

1. Clone the repo

bashgit clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

2. Add your Gemini API key

Open index.html and set your key in the inline script near the top:

jswindow.__ENV__ = {
  API_KEY: "YOUR_GEMINI_API_KEY"
};

Get a key from Google AI Studio.

3. Run it

No install required — just serve the folder with any static server:

bash# Option A: VS Code Live Server extension → right-click index.html → "Open with Live Server"

# Option B: Python
python -m http.server 5500

# Option C: Node (via npx)
npx serve .

Then open the printed local URL in your browser.


💡 Because everything loads as native ES modules, you generally can't just double-click index.html and open it as a file:// URL — most browsers block ES module imports from the local filesystem for security reasons. Use one of the local server options above.




🧩 How It Works


Calibration — as you type into the monitor, the app records keystroke timestamps and computes your baseline typing speed (WPM) and pause consistency over your first ~25 keystrokes.
Detection — after calibration, each new batch of keystrokes is compared against your baseline. Large deviations in speed and/or pause variability push the stress score up; steady, consistent typing keeps it low.
Response — the UI reacts live: the indicator and trend chart update immediately, and if your score crosses into the "High" range, the app offers an AI chat companion or a relaxation panel.


