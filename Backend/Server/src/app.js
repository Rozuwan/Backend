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

// DELETE
app.delete("/users/:id", async (req, res) => {
  const id = req.params.id;
  await userModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "Users deleted successfully",
  });
});

// PATCH
app.patch("/users/:id", async (req, res) => {
  const id = req.params.id;
  const userName = req.body.userName;

  await userModel.findOneAndUpdate(
    // 2 objects => first:find on what basis ,second:what to update
    {
      _id: id,
    },
    {
      userName: userName,
    },
  );

  res.status(200).json({
    message: "Username updated successfully",
  });
});



module.exports = app;
