const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017";

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let notes;

app.get("/api/notes", async (req, res) => {
  res.json(await notes.find().sort({ createdAt: -1 }).toArray());
});

app.post("/api/notes", async (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text) return res.status(400).json({ error: "text is required" });
  const note = { text, createdAt: new Date() };
  await notes.insertOne(note);
  res.status(201).json(note);
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

MongoClient.connect(MONGO_URL).then((client) => {
  notes = client.db("notesdb").collection("notes");
  app.listen(PORT, () => console.log(`notes app listening on ${PORT}`));
});
