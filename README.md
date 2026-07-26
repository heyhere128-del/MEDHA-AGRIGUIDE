# AgriGuide Smart Farming Assistant

AgriGuide is an AI-supported agricultural application designed for small-scale and beginner farmers who need simple, organized, and understandable farming information. It brings crop selection, an offline farming assistant, activity journaling, and a personalized dashboard into one platform — no external APIs or databases required.

## Project Overview

Agricultural information is often scattered across websites, manuals, government sources, and technical documents. AgriGuide provides a single offline-capable demonstration app where farmers can:

- Create a local farm profile with simulated authentication
- Select a primary crop for personalized guidance
- Ask natural-language farming questions answered from a local knowledge base
- Record and review farm journal entries
- View activity statistics on a personalized dashboard

This project was built for **Workshop 1.3 and 1.4** using React, Vite, and React Router with all data persisted in `localStorage`.

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm 9 or later

### Setup

```bash
# Clone or navigate to the project directory
cd medha-Agriguide

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the URL shown in the terminal (typically **http://localhost:5173**).

## npm Commands

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start Vite development server            |
| `npm run build`   | Build production bundle to `dist/`       |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint on the project                |

## Folder Structure

```
medha-Agriguide/
├── public/
│   └── favicon.svg              # App favicon
├── src/
│   ├── assets/
│   │   └── logo.svg             # Brand logo asset
│   ├── components/
│   │   ├── ChatMessage.jsx      # Chat bubble with source, confidence, ratings
│   │   ├── CropCard.jsx         # Selectable crop card
│   │   ├── EmptyState.jsx       # Empty state placeholder
│   │   ├── GoogleSignInButton.jsx # Simulated Google sign-in button
│   │   ├── JournalEntryCard.jsx # Journal entry display with delete
│   │   ├── Layout.jsx           # App shell with navigation and logout
│   │   ├── LoadingSpinner.jsx   # Loading indicator
│   │   ├── Notification.jsx     # Toast-style notifications
│   │   ├── ProtectedRoute.jsx   # Auth guard for private routes
│   │   ├── QuickLinkCard.jsx    # Dashboard quick link card
│   │   ├── StatCard.jsx         # Dashboard statistic card
│   │   └── SuggestedQuestions.jsx # Clickable suggested question chips
│   ├── data/
│   │   ├── crops.js             # Crop catalog and activity categories
│   │   ├── knowledgeBase.js     # Simulated agricultural knowledge base
│   │   └── suggestedQuestions.js # Suggested assistant questions and topics
│   ├── hooks/
│   │   ├── useAuth.js           # Authentication state hook
│   │   └── useLocalStorage.js   # Generic localStorage sync hook
│   ├── pages/
│   │   ├── AssistantPage.jsx    # AI farming assistant chat
│   │   ├── CropSelectionPage.jsx # Crop selection grid
│   │   ├── DashboardPage.jsx    # Personalized farm dashboard
│   │   ├── JournalPage.jsx      # Farm journal form and entries
│   │   ├── LandingPage.jsx      # Public landing page
│   │   └── LoginPage.jsx        # Registration / simulated login
│   ├── services/
│   │   ├── authService.js       # User session management
│   │   ├── chatService.js       # Knowledge base matching and chat history
│   │   ├── cropService.js       # Selected crop persistence
│   │   ├── journalService.js    # Journal CRUD operations
│   │   └── storageService.js    # localStorage wrapper
│   ├── utils/
│   │   ├── formatDate.js        # Date and confidence formatting
│   │   └── validation.js        # Form validation helpers
│   ├── App.jsx                  # Route definitions
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles and theme
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Features

### 1. Landing Page
Professional agriculture-themed landing page with app name, hero heading, feature highlights, Get Started button, and simulated Google Sign In.

### 2. Simulated Authentication
Manual registration or simulated Google login with full name, email, farm name, and region. Session stored in `localStorage` with logout support.

### 3. Crop Selection
Six crops (Rice, Corn, Wheat, Tomato, Cotton, Soybean) with descriptions. Selection persists and provides context to the assistant.

### 4. AI Farming Assistant
Natural-language chat powered by a local keyword-matching knowledge base covering soil preparation, planting, irrigation, fertilizer, pests, diseases, harvesting, storage, and crop planning. Shows source, confidence, loading state, helpful/not helpful ratings, high-risk warnings, and unsupported question handling.

### 5. Farm Journal
Record activities with title, date, crop, category, and notes. Entries persist locally with delete confirmation.

### 6. Dashboard
Displays selected crop, journal count, recent activity, questions asked, helpful ratings, average confidence, quick links, and personalized welcome message.

## Known Limitations

- **Simulated authentication** — No real Google OAuth or Firebase; credentials are stored only in browser localStorage.
- **Offline knowledge base** — Answers use keyword matching, not a live AI model (Gemini, GPT, etc.).
- **Single device** — Data does not sync across browsers or devices.
- **No weather or sensor data** — All information is static sample content.
- **English only** — No multilingual support in this version.

## Future Enhancements

- Live weather updates integrated with regional forecasts
- Crop disease image diagnosis using computer vision
- Farm sensor integration (soil moisture, temperature, humidity)
- Multilingual support for regional languages
- Farmer marketplace for seeds, tools, and produce
- Real Firebase authentication with secure user accounts
- Gemini API integration for dynamic AI-powered responses

## License

This project is for educational and demonstration purposes.
