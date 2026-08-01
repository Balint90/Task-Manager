import express from "express";

const app = express();
const port = 3000;

// Simple API endpoint for test purposes
app.get("/", (req, res) => {
  res.send("Task Manager API is running perfectly! 🚀");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
