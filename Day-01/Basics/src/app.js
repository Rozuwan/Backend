// creation of server

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Halo");
});

module.exports = app;
