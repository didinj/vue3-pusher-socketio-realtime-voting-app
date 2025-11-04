import express from "express";
import Pusher from "pusher";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Configure Pusher
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.PUSHER_CLUSTER,
  useTLS: true
});

// In-memory storage for polls
let polls = [];

// Create a new poll
app.post("/polls", async (req, res) => {
  const { question, options } = req.body;
  const newPoll = {
    id: Date.now(),
    question,
    options: options.map(o => ({ text: o, votes: 0 }))
  };
  polls.push(newPoll);

  try {
    await pusher.trigger("polls", "poll-created", newPoll);
    res.status(201).json(newPoll);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// Vote on a poll
app.post("/polls/:id/vote", async (req, res) => {
  const pollId = parseInt(req.params.id);
  const { optionIndex } = req.body;
  const poll = polls.find(p => p.id === pollId);
  if (!poll || !poll.options[optionIndex])
    return res.status(400).json({ message: "Invalid poll or option" });

  poll.options[optionIndex].votes += 1;

  try {
    await pusher.trigger("polls", "poll-voted", { pollId, optionIndex, poll });
    res.json(poll);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// List all polls
app.get("/polls", (req, res) => res.json(polls));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Pusher server running on port ${PORT}`));
