const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Store chat history in memory
let chatHistory = [];

// Helper: Random reply
function randomReply(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Helper: Time-based greeting
function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning ☀️";
  if (hour < 18) return "Good Afternoon 🌤";
  return "Good Evening 🌙";
}

// Helper: Math calculator
function calculateMath(message) {
  try {
    const clean = message.replace(/[^0-9+\-*/().]/g, "");
    if (!clean) return null;
    return eval(clean);
  } catch {
    return null;
  }
}

app.post("/chat", (req, res) => {
  let userMessage = req.body.message.toLowerCase();
  let reply = "";

  // TIME GREETING
  if (userMessage.includes("hi") || userMessage.includes("hello")) {
    reply = getGreeting() + " Anudeep 👋";
  }

  // HOW ARE YOU (multiple variations)
  else if (userMessage.includes("how are you")) {
    reply = randomReply([
      "I'm doing great 😄",
      "All systems running perfectly 🤖",
      "I am awesome! How about you?",
      "Feeling smart today 😎"
    ]);
  }

  // MATH CALCULATOR
  else if (/[\d+\-*/]/.test(userMessage)) {
    const result = calculateMath(userMessage);
    if (result !== null) {
      reply = "The answer is: " + result;
    } else {
      reply = "I couldn't calculate that.";
    }
  }

  // CHAT HISTORY COMMAND
  else if (userMessage.includes("history")) {
    reply = chatHistory.length > 0
      ? chatHistory.join("\n")
      : "No chat history yet.";
  }

  else if (userMessage.includes("bye")) {
    reply = randomReply([
      "Goodbye 👋",
      "See you later 😄",
      "Take care!",
      "Chat again soon 🤖"
    ]);
  }

  else {
    reply = randomReply([
      "Interesting 🤔",
      "Tell me more...",
      "I’m still learning 😅",
      "Can you explain that differently?"
    ]);
  }

  // Save history
  chatHistory.push("You: " + req.body.message);
  chatHistory.push("Bot: " + reply);

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
