export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Please enter your concern.",
    });
  }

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
      text: "Write down the main problem causing stress and break it into smaller parts.",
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
      text: "If the difficulty continues or becomes overwhelming, consider appropriate professional support.",
      completed: false,
    },
  ];

  res.json({
    message: "Analysis completed 🤖",
    category,
    summary: `Based on your concern, this appears to be mainly related to ${category.toLowerCase()}.`,
    tasks,
  });
}