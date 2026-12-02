// creation of server
const express = require("express");
const app = express();

// middleware
app.use(express.json());

const users = [];

app.post("/users", (req, res) => {
  users.push(req.body);
  res.status(201).json({
    message: "user created successfully",
  });
});

module.exports = app;
