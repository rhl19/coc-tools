# ⚔️ Clash Intelligence Pro

**Advanced Clash of Clans Companion PWA**

A professional-grade, Play Store–ready Progressive Web App that serves as an intelligent strategic assistant for Clash of Clans players.

---

## 🚀 Features

- **Smart Dashboard** – Player overview, trophy tracking, win rates, activity heatmaps
- **Upgrade Planner** – Priority lists, builder optimization, rush detection, completion prediction
- **War Intelligence** – War readiness, offensive/defensive indexes, attack recommendations
- **Base Analysis** – Air/ground defense ratings, weakness detection (JSON village data)
- **Hero & Equipment Optimization** – ROI calculations, pet synergy, timeline estimator
- **Clan Dashboard** – Donation tracking, inactive detection, member rankings
- **Advanced Calculators** – Upgrade costs, war weight, max-out estimators
- **AI-Powered Insights** – Powered by DeepSeek R1 via OpenRouter

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 (Vite) | UI Framework |
| Material UI v5 | Component Library |
| vite-plugin-pwa | PWA Support |
| Recharts | Data Visualization |
| Framer Motion | Animations |
| OpenRouter API | AI Integration |
| IndexedDB (idb) | Offline Storage |

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/clash-intelligence-pro.git
cd clash-intelligence-pro

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Fill in your API keys in .env

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
