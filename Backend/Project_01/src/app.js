const express = require("express");
const multer = require("multer");

const app = express();

// middleware
app.use(express.json());

// read files
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log(req.body);
  console.log(req.file);


  
  res.status(201).json({
    message: "image posted sucessfully",
  });
});

module.exports = app;
