const express = require("express");
const app = express();

// middleware (important)
app.use(express.json());

// routes
const notesRouter = require("./routes/notes");

app.use("/api/notes", notesRouter);

// home route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Notes API</h1> <p>Welcome to Notes API</p>Samuel<p>My name is Samuel</p><p>Welcome to Notes API</p>");
});

// start server
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});