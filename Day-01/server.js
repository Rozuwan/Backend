const express = require('express')

const app = express()

app.get("/",(req,res)=>{
    res.send("hello wassup")
})
app.get("/about",(req,res)=>{
    res.send("About ")
})


app.listen(3000)