# F1 Winter World Championship

A Next.js 14+ companion app for F1 fans during the off-season.

## Features

- **Hub:** View 5 legendary historic races.
- **Race Detail:** Friday (Briefing), Saturday (Predictions), Sunday (Bingo/Results), Pit Wall (AI Chat).
- **Gamification:** Make predictions and play Bingo. Scores are persisted locally.
- **AI Integration:** "Pit Wall" chat and "Hype Intro" generation using Google Gemini.
- **Progress Tracking:** Track your watch progress through the winter break.

## Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Configure API Key:**
    - Create a `.env.local` file in the root directory.
    - Add your Google Gemini API key:
      ```env
      GEMINI_API_KEY=your_api_key_here
      ```
    - You can get a key from [Google AI Studio](https://makersuite.google.com/app/apikey).

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **AI:** Google Generative AI SDK
- **Persistence:** LocalStorage (Custom Hook)
