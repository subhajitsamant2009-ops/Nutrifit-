# ⚡ NutriScan — AI Nutrition Analyzer

An AI-powered web app that shows the **% Daily Value** of every nutrient in any food item, built with React + Vite and the Anthropic Claude API.

![NutriScan Screenshot](https://i.imgur.com/placeholder.png)

## ✨ Features

- 🔍 Search any food (avocado, grilled chicken, pizza, etc.)
- 📊 Visual progress bars for every nutrient
- 🏷️ HIGH / LOW badges based on % Daily Value
- 🎨 Grouped by: Macronutrients, Fats, Carbs, Vitamins, Minerals
- ⚡ Quick-pick buttons for common foods
- 📱 Mobile-friendly, dark UI

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/nutriscan.git
cd nutriscan
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your API key

```bash
cp .env.example .env
```

Open `.env` and add your Anthropic API key:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

Get your key at [console.anthropic.com](https://console.anthropic.com/).

### 4. Run the app

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 🏗️ Project Structure

```
nutriscan/
├── index.html
├── vite.config.js
├── package.json
├── .env.example
├── .gitignore
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Root component & state
    ├── api.js            # Anthropic API calls
    ├── constants.js      # Colors, categories, quick picks
    ├── index.css         # Global styles & keyframes
    └── components/
        ├── SearchBar.jsx     # Input + quick picks
        ├── ResultsPanel.jsx  # Food card + grouped nutrients
        ├── NutrientGroup.jsx # Category section
        └── NutrientBar.jsx   # Individual nutrient row
```

---

## 🔑 API Key Security

> ⚠️ **Important:** This app calls the Anthropic API directly from the browser for demo/local purposes. **Never deploy this publicly with your API key exposed.** For a production app, proxy the API through your own backend server.

---

## 🛠️ Build for production

```bash
npm run build
npm run preview
```

---

## 📄 License

MIT
