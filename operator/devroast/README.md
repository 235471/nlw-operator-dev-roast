# 🔥 DevRoast

**Brutally honest AI-powered code reviews.** Stop hiding your technical debt and get it roasted by our senior AI engineer.

![DevRoast Hero](https://github.com/user-attachments/assets/your-placeholder-image)

## 🚀 Features

- **Brutal Reviews:** No mercy, just truth. Powered by Gemini Flash 2.0 (and 3.1 Lite).
- **Tone Selection:** Choose between "Cordial" if you're sensitive, or "Sarcastic" if you want the full experience.
- **Interactive Highlighting:** Beautiful code rendering with real-time analysis overlays.
- **Shame Leaderboard:** See where your code ranks among the "best of the worst".
- **Real-time Metrics:** Tracking total roasts and average scores across the community.

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack)
- **API Runtime:** tRPC v11 + TanStack Query
- **Database:** Drizzle ORM + PostgreSQL
- **AI:** Google Gemini SDK (@ai-sdk/google)
- **Styling:** Tailwind CSS + `tailwind-variants`
- **Formatting/Linting:** Biome

### 1. Prerequisites
- Node.js 20+
- Docker (for PostgreSQL)
- Google AI API Key

### 2. Setup Environment
Clone the repo and create your `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your variables:
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/devroast"
GOOGLE_API_KEY="your_gemini_api_key_here"
```

### 3. Start Database
```bash
docker-compose up -d
```

### 4. Install & Run
```bash
npm install
npm run db:push
npm run dev
```

## 📜 Commands

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run lint`: Run Biome check
- `npm run format`: Format code with Biome
- `npm run db:generate`: Generate migrations
- `npm run db:push`: Sync schema to database

---

*Disclaimer: This is for fun and learning. Don't take the roasts too seriously, even if the AI is 100% right.*
