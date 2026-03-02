# Confleco — Intelligent Conflict-to-Commodity Analytics Platform

> Real-time NLP platform that analyzes global geopolitical conflict news and measures its impact on strategic commodity prices in Indonesia.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.134-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

| Feature | Description |
|---|---|
| **Dashboard** | Live GDELT news feed with ML-based impact classification on Oil, Wheat, Gas & Gold |
| **Cross-Media Bias Analysis** | AI-powered comparison of Western vs Eastern media framing on the same event |
| **Global-Local Matrix** | Regional risk mapping (Middle East, Eastern Europe, South China Sea) |
| **Multilingual (i18n)** | Full English ↔ Bahasa Indonesia toggle with dynamic article translation |
| **Reports & Export** | Download analysis data as CSV |
| **Authentication** | Sign Up / Sign In via Better Auth with session protection |
| **5-Min Smart Cache** | Server-side caching to reduce GDELT API load |

---

## Tech Stack

### Frontend
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Auth:** Better Auth
- **Charts:** Recharts
- **Icons:** Lucide React
- **ORM:** Drizzle ORM + libSQL (SQLite)

### Backend
- **Framework:** FastAPI (Python)
- **ML:** scikit-learn, NLTK
- **Translation:** deep-translator (Google Translate)
- **Data Sources:** GDELT Project API (free, no key required)
- **Data Processing:** Pandas, BeautifulSoup4, feedparser

---

## Prerequisites

Before you begin, make sure you have installed:

- **Node.js** ≥ 18.x — [Download](https://nodejs.org/)
- **Python** ≥ 3.10 — [Download](https://www.python.org/downloads/)
- **Git** — [Download](https://git-scm.com/)

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/Confleco.git
cd Confleco
```

### 2. Setup Backend (Python / FastAPI)

```bash
# Navigate to backend folder
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# Windows (PowerShell):
.\venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install all dependencies
pip install -r requirements.txt

# Download NLTK data (required for NLP analysis on first run)
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
```

### 3. Setup Frontend (Next.js)

```bash
# Open a NEW terminal, navigate to frontend folder
cd frontend

# Install Node.js dependencies
npm install
```

### 4. Configure Environment Variables

Create a file named `.env.local` inside the `frontend/` directory:

```bash
# frontend/.env.local
BETTER_AUTH_SECRET="your-strong-random-secret-key"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

> **Tip:** Generate a strong secret with: `openssl rand -base64 32`

---

## Running the Application

You need **two terminals** running simultaneously:

### Terminal 1 — Start the Backend

```bash
cd backend
.\venv\Scripts\activate          # Windows
# source venv/bin/activate       # macOS / Linux
fastapi dev main.py
```

The API server will start at: **http://localhost:8000**

### Terminal 2 — Start the Frontend

```bash
cd frontend
npm run dev
```

The web app will start at: **http://localhost:3000**

### 5. Open in Browser

1. Navigate to **http://localhost:3000**
2. You will be redirected to the **Login** page
3. Click **Sign Up** to create a new account
4. After signing in, you'll land on the **Dashboard** with live GDELT data

---

## Project Structure

```
Confleco/
├── backend/                    # Python FastAPI server
│   ├── main.py                 # API routes & GDELT integration
│   ├── ml_model.py             # ML sentiment/impact analysis
│   ├── requirements.txt        # Python dependencies
│   └── venv/                   # Virtual environment (not committed)
│
├── frontend/                   # Next.js 16 application
│   ├── src/
│   │   ├── app/                # App Router pages
│   │   │   ├── page.tsx        # Dashboard (main page)
│   │   │   ├── bias/           # Cross-Media Bias Analysis
│   │   │   ├── matrix/         # Global-Local Matrix
│   │   │   ├── reports/        # Reports & Exports
│   │   │   ├── settings/       # Account Settings
│   │   │   ├── login/          # Authentication page
│   │   │   └── layout.tsx      # Root layout with providers
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   │   └── DashboardLayout.tsx
│   │   └── lib/                # Utilities & configuration
│   │       ├── auth.ts         # Better Auth server config
│   │       ├── auth-client.ts  # Better Auth client config
│   │       ├── export.ts       # CSV export utility
│   │       └── i18n/           # Internationalization
│   │           ├── LanguageContext.tsx
│   │           └── translations.ts
│   ├── .env.local              # Environment variables (not committed)
│   └── package.json
│
└── README.md                   # This file
```

---

## Data Sources

| Source | Type | Key Required | Usage |
|---|---|---|---|
| [GDELT Project API](https://api.gdeltproject.org/) | News Articles | ❌ No | Primary conflict news feed |
| [Google Translate](https://pypi.org/project/deep-translator/) | Translation | ❌ No | Dynamic article translation |
| World Bank / FRED API | Commodity Prices | ❌ No | Client-side price fetching (planned) |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/data/dashboard` | Aggregate dashboard statistics |
| `GET` | `/api/data/documents?query=...&lang=en` | Fetched & translated GDELT news |
| `GET` | `/api/data/bias?query=...&lang=en` | Cross-media bias comparison data |
| `POST` | `/api/analyze` | Analyze a custom text snippet |

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `GDELT Error` in backend terminal | GDELT API may be temporarily unavailable; the app falls back to mock data automatically |
| Frontend shows "Fetching..." forever | Make sure the Python backend is running on port `8000` |
| Sign Up / Sign In fails | Ensure `.env.local` exists in `frontend/` with a valid `BETTER_AUTH_SECRET` |
| Translation not working | Check your internet connection; `deep-translator` requires online access |

---

## License

This project is developed for academic and educational purposes.

---

Built with ❤️ using Next.js, FastAPI, and GDELT

Website Preview:
<img width="1830" height="995" alt="bisa" src="https://github.com/user-attachments/assets/9f470fff-72c6-4b27-b5d6-9a2db37c26ee" />
<img width="1840" height="996" alt="dasboard" src="https://github.com/user-attachments/assets/16390dd2-a1a5-4504-bc3c-2b7c2c75e1ae" />


