import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // Allow frontend connections (configure properly in production)
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory storage for polls
let polls = [];

// Socket.IO event handlers
io.on("connection", socket => {
  console.log("Client connected:", socket.id);

  // Send current polls when a client connects
  socket.emit("polls", polls);

  // Handle new poll creation
  socket.on("createPoll", poll => {
    const newPoll = {
      id: Date.now(),
      question: poll.question,
      options: poll.options.map(o => ({ text: o, votes: 0 }))
    };
    polls.push(newPoll);
    io.emit("polls", polls); // Broadcast update to all clients
  });

  // Handle voting
  socket.on("vote", ({ pollId, optionIndex }) => {
    const poll = polls.find(p => p.id === pollId);
    if (poll && poll.options[optionIndex]) {
      poll.options[optionIndex].votes += 1;
      io.emit("polls", polls); // Broadcast new results
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`✅ Socket.IO server running on port ${PORT}`);
});
