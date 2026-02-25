const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const MAX_HISTORY = 100;
const stories = [];

app.use(express.static('public'));

io.on('connection', (socket) => {
  socket.emit('stories:init', stories);

  socket.on('story:submit', (payload = {}) => {
    const text = typeof payload.text === 'string' ? payload.text.trim() : '';

    if (!text) {
      socket.emit('story:error', 'Story cannot be empty.');
      return;
    }

    const story = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text,
      author: payload.author?.trim() || 'Anonymous',
      createdAt: new Date().toISOString()
    };

    stories.push(story);
    if (stories.length > MAX_HISTORY) {
      stories.shift();
    }

    io.emit('story:new', story);
  });
});

server.listen(PORT, () => {
  console.log(`Anonymous story chat running on http://localhost:${PORT}`);
});
