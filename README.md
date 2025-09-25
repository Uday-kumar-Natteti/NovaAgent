# NovaAgent – Your Minimal AI Assistant

NovaAgent is a clean, minimal, web-based AI agent powered by **GPT-4-Turbo**.  
It allows users to chat with an AI, execute quick tasks, view history, and experience a smooth, modern UI. The project is built with **Next.js 14**, **TypeScript**, and **React**.

---

## Features

- Chat with NovaAgent (powered by GPT-2.5/gemini)
- Quick task buttons for common tasks
- Light/Dark mode toggle
- Minimal and modern UI design
- History panel to track previous responses
- Standalone-ready (npm run build & npm start)
- Fully in English for international usage

---

## Setup Instructions

1. **Clone the repository:**

```bash
git clone <your-repo-url>
cd NovaAgent
```

2. **Create `.env.local` from example:**

```bash
cp .env.example .env.local
```

Add your **OpenAI API key**:

```
NEXT_PUBLIC_OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
AI_MODEL=GPT-4-Turbo
```

3. **Install dependencies:**

```bash
npm install
```

4. **Run development server:**

```bash
npm run dev
```

5. **Build and start production:**

```bash
npm run build
npm start
```

6. **Open in browser:**

[http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
NovaAgent/
├─ .env.example
├─ README.md
├─ package.json
├─ next.config.js
├─ tsconfig.json
├─ public/
├─ styles/
└─ src/
   ├─ constants.ts
   ├─ utils/
   └─ pages/
   └─ components/
```

---

## Customization

- **Change AI model:** `.env.local` → `AI_MODEL`
- **Default prompts/persona:** `src/constants.ts`
- **Colors and themes:** `styles/theme.css`
- **UI elements:** `src/components/`

---

## Credits

- Built upon **AutoGPT-Next-Web** template by ElricLiu
- Rebranded and enhanced as **NovaAgent**
- Uses **Next.js**, **React**, **TypeScript**, **Axios**, and **OpenAI API**

