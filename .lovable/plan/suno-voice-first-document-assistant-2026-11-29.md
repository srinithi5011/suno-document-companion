# SUNO — Voice-First Document Assistant

## What will change
- Replace the starter home page with a single responsive chat screen for Suno, including document status, language selection, conversation history, voice controls, and clear/remove actions.
- Add real browser-side PDF.js extraction with clear handling for invalid, unreadable, and scanned/image-only files. Keep the document in the current browser session; do not upload or persist it.
- Add browser speech recognition with editable transcription and speech synthesis controls for English, Hindi, Tamil, Telugu, and Malayalam.
- Add a server-only Gemini answer function that receives the selected document text and language, reports missing setup honestly, and instructs the model to answer only from the document or say the information is unavailable. The exact AI connection remains subject to the open choice between built-in Lovable AI and a private Gemini API key.
- Update Suno’s visual tokens and the home page’s unique metadata; leave other project configuration and GitHub integration intact.

## Implementation approach
- Use the existing TanStack Start route and UI primitives; add only PDF.js as a needed dependency.
- Keep PDF parsing, speech recognition, and speech synthesis in browser interactions; keep model credentials and provider calls inside a server function.
- Add focused tests for document-only answer instructions and run the relevant app tests.
- Verify the live home screen and exercise PDF upload and voice/UI behavior where browser support permits.

## Technical details
- Main page: `src/routes/index.tsx`; design tokens: `src/styles.css`.
- PDF extraction and Gemini server function: small modules under `src/lib/`.
- Keep generated Cloud files, `.env`, auth middleware, and existing repository wiring untouched.
- No database, persistent document storage, authentication, or WhatsApp integration is needed for this MVP.
