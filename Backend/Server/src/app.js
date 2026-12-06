const express = require("express");
const userModel = require("./models/userModel");

const app = express();
app.use(express.json());

// post
app.post("/users", async (req, res) => {
  const data = req.body; /*{id,description}*/

  await userModel.create({
    id: data.id,
    userName: data.userName,
  });
  res.status(201).json({
    message: "users created successfully",
  });
});

//GET
app.get("/users", async (req, res) => {
  // saved users output inside users array
  const users = await userModel.find();
  //  find =>[{},{},{},{}]
  // findOne => {} or null
  res.status(200).json({
    message: "Users fetched successfully",
    users: users,
  });
});

module.exports = app;
