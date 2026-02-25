# Anonymous Story Chat App

A simple React + Node.js chat-style website where anyone can share their story with everyone in real time.

## Features

- Anonymous posting (optional display name)
- Real-time updates using Socket.IO
- In-memory story feed with latest 100 stories
- No sign-up required

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000`

## Notes

- Stories are stored in memory and are cleared when server restarts.
