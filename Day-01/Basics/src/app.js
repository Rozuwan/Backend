// creation of server
const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    res.send("ahh hallo")
})

module.exports = app;
