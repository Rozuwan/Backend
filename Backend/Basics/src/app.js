const express = require("express");
const app = express();

app.use(express.json());

const users = [];

// POST method
app.post("/users", (req, res) => {
  users.push(req.body);

  res.status(201).json({
    message: "users ceated successfully",
    users: users,
  });
});

// Get method
app.get("/users", (req, res) => {
  res.status(200).json({
    message: "users fetched successfully",
    users: users,
  });
});

// DELETE method
// delete/users/(0,1,40,50)=>dynamic
app.delete("/users/:index", (req, res) => {
  const index = req.params.index;

  delete users[index];

  res.status(200).json({
    message: "users deleted successfully",
  });
});

// PATCH method
app.patch("/users/:index", (req, res) => {
  const index = req.params.index;

  // define what do u wanna change for eg: this changes the username only not other details for other details u have to implement separate variables
  const username = req.body.username;

  users[index].username = username;

  res.status(200).json({
    message: "username updated successfully",
  });
});



module.exports = app;
