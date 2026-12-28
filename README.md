# TestPilot AI

A minimal React + TypeScript demo of a real [TensorPass AI Connect](https://tensorpass.app/docs) integration for a software engineering recruitment application. A visitor connects an AI provider through the official TensorPass flow (or uses the site's free answers) and chats with an assistant that helps with software testing topics.

## Features

- TensorPass AI Connect provider connection via `ConnectButton` / `useAiConnect`
- Real AI conversation via `useAiChat` — questions are answered by the visitor's connected AI account or TensorPass free answers
- Message history with user/assistant bubbles and tool-call activity
- Loading ("Thinking…"), error, stopped and failed states
- Three clickable suggested prompts
- Clear conversation
- Responsive dark developer UI (Tailwind CSS)

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `@tensorpass/aiconnect` + `@tensorpass/aiconnect-react` (0.1.x)

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and set your TensorPass site key:

```bash
cp .env.example .env
```

```env
VITE_TENSORPASS_SITE_KEY=tpk_...
```

### Getting a site key

The site key identifies your site to AI Connect. It is **public by design** — it ships in the client bundle — it is not a secret credential.

```bash
npx @tensorpass/aiconnect site-key <your-domain>
```

With a valid site key the site gets free answers (3 per visitor per 24h), Sign in with TensorPass, and an Explore listing. To verify the domain, publish `tensorpass-key=<key>` at `https://<domain>/.well-known/tensorpass-site.txt` (i.e. `public/.well-known/tensorpass-site.txt` in this Vite app) or as a `tensorpass-key` TXT record. See https://github.com/tensorpass/aiconnect#the-site-key.

Without a site key the app still renders, but the SDK logs a console warning and no provider connection or answers will work.

## Run locally

```bash
npm run dev
```

Open http://localhost:5173.

## How to connect an AI

1. Click **Connect AI** in the header. The official `ConnectButton` opens the TensorPass connect picker.
2. Choose a provider — the AI Wallet browser extension / TensorPass app, or a web sign-in (OpenRouter / TensorPass plan).
3. Once connected, the status pill shows provider and model, and you can chat.

## How the integration works

- `src/aiconnect.ts` constructs one `AiConnect` client with the site key from `VITE_TENSORPASS_SITE_KEY`.
- `AiConnectProvider` (in `src/App.tsx`) exposes the client and connection state to the tree.
- `Header` uses `useAiConnect()` for live status and renders the SDK's `ConnectButton`.
- `Chat` uses `useAiChat({ system })` which returns `turns`, `send`, `stop`, `reset`, `busy`, `error`, `connected` and `answering`. `send(question)` routes the question through the connected provider (or free answers when eligible); answers stream back into `turns`.

See `docs/IMPLEMENTATION_EXPLANATION.md` for details.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | ESLint |
| `npm run preview` | Preview the production build |

## Publishing to GitHub

```bash
git init
git add .
git commit -m "TestPilot AI: TensorPass AI Connect demo"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Make sure `.env` is gitignored (it is, by the Vite template) — only `.env.example` is committed.
