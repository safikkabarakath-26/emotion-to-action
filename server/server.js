import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Emotion to Action AI server is running 🚀",
  });
});

app.post("/api/analyze", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Please enter your concern.",
    });
  }

  console.log("Concern received:", message);

  const text = message.toLowerCase();

  let category = "Emotional Wellbeing";

  if (
    text.includes("exam") ||
    text.includes("study") ||
    text.includes("college") ||
    text.includes("concentrate")
  ) {
    category = "Academic Stress";
  } else if (
    text.includes("money") ||
    text.includes("financial") ||
    text.includes("fee")
  ) {
    category = "Financial Stress";
  } else if (
    text.includes("sleep") ||
    text.includes("tired") ||
    text.includes("insomnia")
  ) {
    category = "Sleep & Energy";
  } else if (
    text.includes("career") ||
    text.includes("job") ||
    text.includes("future")
  ) {
    category = "Career Uncertainty";
  } else if (
    text.includes("alone") ||
    text.includes("lonely") ||
    text.includes("friend")
  ) {
    category = "Social & Emotional Wellbeing";
  }

  const tasks = [
    {
      id: 1,
      text: "Take 5 minutes to pause, breathe slowly, and notice how you are feeling.",
      completed: false,
    },
    {
      id: 2,
      text: "Write down the main problem that is causing you stress and break it into smaller parts.",
      completed: false,
    },
    {
      id: 3,
      text: "Choose one small action you can complete today.",
      completed: false,
    },
    {
      id: 4,
      text: "Talk to a trusted friend, family member, teacher, or mentor.",
      completed: false,
    },
    {
      id: 5,
      text: "If the difficulty continues or becomes overwhelming, consider reaching out to appropriate professional support.",
      completed: false,
    },
  ];

  res.json({
    message: "Mock AI analysis completed 🤖",
    category: category,
    summary: `Based on your concern, this appears to be mainly related to ${category.toLowerCase()}. Here are some practical next steps you can try.`,
    tasks: tasks,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AI server running on port ${PORT}`);
});