# NexTalk Frontend

NexTalk is a real-time chat app for one-to-one and group conversations, in the style of WhatsApp Web. This repository is the React client: sign-in, the chat interface, realtime updates over Socket.IO, file and voice-note uploads, an offline-first message cache, and an anonymous "temp chat" mode that needs no account. It talks to a Node.js/Express backend over REST and Socket.IO.

- **Live demo:** https://nextalk.codeflyx.online/
- **Backend repository:** https://github.com/kashif4817/nextalk-backend

## Features

- **Sign-in with Google or GitHub** through Supabase Auth (OAuth, no passwords), followed by a one-time username setup.
- **Direct messages and group chats.** Pick members and name a group. Pin, mute and archive conversations, and open Starred and Archived views.
- **Real-time messaging** over Socket.IO: new messages, typing indicators, online and last-seen presence, and delivered and read receipts.
- **Message actions:** reply, emoji reactions, star, delete for me or for everyone, and clear chat.
- **File and image attachments:** images, videos, documents and audio files (up to 30 per batch), camera capture and an in-app media viewer. Files are uploaded through the backend to Cloudinary (5 MB for images, 25 MB for other files).
- **Voice notes** recorded in the browser with `MediaRecorder` (up to 5 minutes).
- **Temporary anonymous chats** (`/temp`): a two-person room shared by link, with no account. Messages are relayed through a separate Socket.IO namespace and are never stored.
- **Offline-first cache:** TanStack Query persisted to IndexedDB (`idb-keyval`). Chats and the newest 50 messages per chat load from disk before the network responds. The cache is kept for up to 7 days and cleared on sign-out.
- **People:** contacts, user search (Explore), profiles, and block/unblock.
- **Settings:** privacy (last seen, profile photo, about, read receipts), sound and desktop notifications for messages that arrive while the tab is in the background, chat wallpapers, message text size, and a light, dark or system theme.

The UI marks voice and video calls, in-chat message search and account deletion as "coming soon". They are not implemented yet.

## Tech stack

| Area | Libraries |
| --- | --- |
| UI | React 19, React Router 7, Tailwind CSS 4, lucide-react, react-hot-toast |
| Build | Vite 7, ESLint 9 |
| Data | TanStack Query 5 with `@tanstack/react-query-persist-client` and `idb-keyval` (IndexedDB) |
| Realtime | socket.io-client 4 |
| Auth | `@supabase/supabase-js` (OAuth session and access token) |
| HTTP | axios (adds the Supabase access token to every request) |
| Emoji | emoji-picker-react data with a custom emoji panel |

## Project structure

```
src/
  components/   Shared UI (logo, static page layout) and chat/ building blocks:
                composer, attachments, voice messages, emoji panel, menus
  context/      React contexts: signed-in user, theme, preferences, chat wallpaper
  data/         Static data: wallpaper presets and mock chat data
  hooks/        Data hooks (conversations, messages, contacts, people, blocked,
                starred), the voice recorder and the temp chat connection
  lib/          Query client and IndexedDB persistence, Socket.IO client, chat
                cache updates, API-to-view adapters, attachment and notification helpers
  pages/        Route screens: landing page, auth, chat/*, temp chat, and the
                product, company and legal pages
  public/       Logo image
  routes/       Route guards for signed-in and signed-out pages
  services/     REST API wrappers per resource (users, conversations, messages,
                uploads, ...) and a streaming helper for the backend AI endpoint
  utils/        Axios instance, Supabase client, toast and profile helpers
```

## Local setup

Prerequisites: Node.js 20.19+ or 22.12+ (required by Vite 7) and a running [NexTalk backend](https://github.com/kashif4817/nextalk-backend). You also need a Supabase project with Google and/or GitHub enabled as auth providers, and `http://localhost:5173/auth/callback` allowed as a redirect URL.

```bash
git clone https://github.com/kashif4817/nextalk-frontend.git
cd nextalk-frontend
npm install
```

Create a `.env` file in the project root (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Base URL of the backend, used for REST (`/api`) and Socket.IO. Defaults to `http://localhost:5000`. |
| `VITE_SUPABASE_URL` | Your Supabase project URL, used for sign-in. |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon (public) key. |

Start the dev server:

```bash
npm run dev
```

The app runs at http://localhost:5173. The backend must allow this origin through its `FRONTEND_URL` setting.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |

## Deployment

`vercel.json` rewrites every path to `index.html`, so client-side routes such as `/chat/:id` and `/t/:roomId` work when the page is reloaded.
