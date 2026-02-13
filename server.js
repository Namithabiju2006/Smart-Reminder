const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const FILE_PATH = "./reminders.json";

// Helper function to read file
function readReminders() {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
}

// Helper function to write file
function saveReminders(reminders) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(reminders, null, 2));
}

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Get all reminders
app.get("/api/reminders", (req, res) => {
  const reminders = readReminders();
  res.json(reminders);
});

// Add reminder
app.post("/api/reminders", (req, res) => {
  const reminders = readReminders();
  const newReminder = {
    id: Date.now(),
    ...req.body
  };

  reminders.push(newReminder);
  saveReminders(reminders);

  res.json(newReminder);
});

// Delete reminder
app.delete("/api/reminders/:id", (req, res) => {
  let reminders = readReminders();
  reminders = reminders.filter(r => r.id != req.params.id);
  saveReminders(reminders);

  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
