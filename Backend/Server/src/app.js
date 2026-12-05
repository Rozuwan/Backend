const express = require("express");
const userModel = require("./models/userModel");

const app = express();
app.use(express.json());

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

module.exports = app;
