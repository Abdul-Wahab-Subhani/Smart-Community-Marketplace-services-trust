const http = require('http');
const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');
const { Server } = require('socket.io');
const initSocket = require('./sockets');
const { attachIO: attachNotificationIO } = require('./services/notificationService');
const { attachIO: attachMessageIO } = require('./controllers/messageController');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  },
});

initSocket(io);
attachNotificationIO(io);
attachMessageIO(io);

const start = async () => {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`[server] Smart Community API running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
};

start();

process.on('unhandledRejection', (err) => {
  console.error('[server] Unhandled Rejection:', err.message);
});
