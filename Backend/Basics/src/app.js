const express = require("express");

const app = express();

// middlewares
app.use(express.json())

const users=[]

app.post("/users",(req,res)=>{
  users.push(req.body)

  res.status(201).json({
    message:"users created successfully",
    users:users
  })

})
module.exports = app;
