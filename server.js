require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
// Serve your frontend files (index.html, style.css, script.js, ن.png)
app.use(express.static(path.join(__dirname)));

// Connect to MongoDB Atlas (Cloud Storage)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Cloud!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// --- Database Schemas ---
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  grade: { type: String, enum: ["primary", "middle", "secondary"], required: true },
  theme: { type: String, enum: ["light", "dark"], default: "light" }
});

const QuizResultSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  subject: { type: String, required: true },
  subtopic: { type: String, required: true },
  level: { type: String, required: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  percentage: { type: Number, required: true },
  date: { type: String, required: true }
}, { timestamps: true });

const User = mongoose.model("User", UserSchema);
const QuizResult = mongoose.model("QuizResult", QuizResultSchema);

// --- API Routes ---

// 1. Create or update user account
app.post("/api/user", async (req, res) => {
  try {
    const { name, email, grade, theme } = req.body;
    const user = await User.findOneAndUpdate(
      { email },
      { name, email, grade, ...(theme ? { theme } : {}) },
      { new: true, upsert: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get user account by email
app.get("/api/user/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Update theme preference in cloud
app.patch("/api/user/:email/theme", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { email: req.params.email },
      { theme: req.body.theme },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Delete user account & their quiz history
app.delete("/api/user/:email", async (req, res) => {
  try {
    await User.deleteOne({ email: req.params.email });
    await QuizResult.deleteMany({ userEmail: req.params.email });
    res.json({ message: "Account and history deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Save a quiz result to cloud
app.post("/api/history", async (req, res) => {
  try {
    const result = new QuizResult(req.body);
    await result.save();
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Get quiz history for a user
app.get("/api/history/:email", async (req, res) => {
  try {
    const history = await QuizResult.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Permanently delete quiz history for a user
app.delete("/api/history/:email", async (req, res) => {
  try {
    await QuizResult.deleteMany({ userEmail: req.params.email });
    res.json({ message: "History permanently deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});