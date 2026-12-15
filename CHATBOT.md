# Portfolio chatbot

The React widget is mounted in `src/App.tsx`. The four FAQ answers and WhatsApp number live in `src/chat/config.ts`; FAQ clicks and exact typed matches do not use the AI API. Other questions are sent to `/api/chat` on the Cloudflare Worker in `src/worker.ts`.

The Worker reads `content/knowledge-base.md` at build time. This file currently contains only the facts supplied with the chatbot request. Add verified project details there to expand what the assistant can answer. The knowledge base is bundled only with the Worker, not the browser.

Set `ADAPTION_API_KEY` as a Cloudflare Worker secret named exactly that. Never place it in `VITE_` variables or commit it. The optional variables in `.env.example` can configure the model, base URL and per-minute limit. The default model is `deepseek-v4.1-flash-1017`, which was listed for the supplied key on December 15, 2026.

Run `npm run build` and `npm run lint`, then `npm run deploy` to publish to Cloudflare. `npm run dev` runs the Vite frontend with the Worker locally. For local AI testing, set a private `.dev.vars` file with `ADAPTION_API_KEY` (it is ignored by Git).

The per-IP limiter is in memory and applies per Worker isolate. For a stricter global production quota, use a Cloudflare Rate Limiting binding or durable shared storage. No visitor questions are persisted by this project.

Live integration status: the key and `deepseek-v4.1-flash-1017` worked from a direct API test, but calls from the deployed Cloudflare Worker to Adaption returned HTTP 403 with an empty body. The chatbot handles this by offering WhatsApp. Ask Adaption to allow requests from Cloudflare Workers or provide a supported endpoint for Worker-origin requests, then retest the live `/api/chat` route. Do not share the API key with support.
