let io;

// Initialize the Socket.IO server
function initializeSocket(httpServer) {
  io = require("socket.io")(httpServer, {
    cors: {
      origin: ["http://localhost:3000", "https://team-29-project.vercel.app", "http://localhost"],
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(`User ID connected: ${socket.id}`);

    // for testing
    socket.on("send_message", (data) => {
      console.log("Test message received:", data);
      socket.emit("receive_message", "Test message received: " + data);
    });

    socket.on("disconnect", () => {
      console.log(`User ID disconnected: ${socket.id}`);
    });
  });
}

// Emit an event to all connected clients
function emitEvent(eventName, data) {
  if (io) {
    io.emit(eventName, data);
  } else {
    console.error("Socket.IO not initialized. Call initializeSocket first.");
  }
}

module.exports = {
  initializeSocket,
  emitEvent,
};
