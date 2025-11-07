import express from "express";
import cors from "cors";

const app = express();
app.use(cors({
  origin: ["http://see.marinode-ai.com"],
  methods: ["GET", "POST"]
}));
app.use(express.json());

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("📩 New contact:", name, email, message);
  res.json({ message: "Message received! Thank you, " + name });
});

app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port 123 ${PORT}`));
