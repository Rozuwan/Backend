const express = require("express");
const noteModel = require("./models/noteModel");

const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body; /*{id,description}*/
  await noteModel.create({
    id: data.id,
    description: data.description,
  });
  res.status(201).json({
    message: "notes created successfully",
  });
});

module.exports = app;
