# Suno Document Companion

Build a responsive React + TypeScript web app called **SUNO – Your Voice-First Document Assistant**.

**Tagline:** Understand anything. Just ask.

### Design
- Premium, modern, mobile-friendly design.
- WhatsApp-inspired chat interface with original Suno branding.
- Warm off-white background, dark green accents, rounded cards and chat bubbles.
- Simple interface with a large, prominent microphone button.
- Keep everything on one main chat screen.

### Core Features

**1. PDF Upload**
- Allow users to upload and remove PDF files.
- Extract actual PDF text using PDF.js.
- Display filename, upload status and page count.
- Handle invalid, scanned and unreadable PDFs properly.

**2. AI Document Assistant**
- Integrate Gemini API through a secure server-side function.
- Use `GEMINI_API_KEY` as an environment secret.
- Answer questions using uploaded PDF content only.
- Explain complicated information in simple language.
- Support summaries, important points and follow-up questions.
- Never invent answers. Clearly state when information is unavailable.
- Show an API setup message if the key is missing.

**3. Voice Input**
- Use browser Speech Recognition.
- Microphone button should start and stop recording.
- Show listening animation and live transcription.
- Allow users to edit transcribed text before sending.
- Provide text input as an alternative.

**4. Voice Output**
- Use browser Speech Synthesis to read AI answers aloud.
- Include play, pause and stop controls.
- Support the selected language where available.

**5. Language Selection**
Support:
- English
- Hindi
- Tamil
- Telugu
- Malayalam

Both questions and answers should use the selected language.

### Main Screen Layout
Include:
- Suno logo and tagline.
- Friendly welcome message.
- PDF upload area.
- Uploaded document card.
- Language selector.
- Chat conversation area.
- Large microphone button.
- Text input and send button.
- Loading and error indicators.
- Clear chat and remove document controls.

### Technical Requirements
- React and TypeScript.
- Reusable components and clean code.
- Secure backend for Gemini integration.
- Responsive on mobile and desktop.
- No exposed API keys.
- No fake AI responses or non-functional buttons.
- Keep the architecture ready for future WhatsApp Cloud API integration, but do not implement WhatsApp now.

### Priority
Build a genuinely working MVP:
1. PDF upload and text extraction.
2. Gemini document-based question answering.
3. Voice input.
4. Spoken answers.
5. Language selection.
6. UI polish.

First inspect the existing project and preserve its GitHub integration and configuration. Implement the complete application in the existing project. Avoid unnecessary dependencies and redesigns.

**Important:** Prioritize working functionality over visual extras. Do not create a static prototype. Clearly identify anything requiring API key configuration.

This project was built with [Lovable](https://lovable.dev).

## Docker

Prerequisites: Docker Engine and Docker Compose v2.

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The container builds the existing Suno app and serves its production preview on port 3000. Stop it with `Ctrl+C` or `docker compose down`.

The app starts without a `.env` file or API keys. `.env.example` is a safe template; no values are required for the main screen. PDF reading and voice features run in the browser. Document Q&A currently displays an honest setup message because an AI connection has not been configured; Docker does not provide fake answers.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8bd4efd6-6e4a-436a-b4a7-f8cdc8fd68b4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? Install Bun 1.4.4, then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Create a production build with `bun run build` and preview it locally with `bun run preview`.
