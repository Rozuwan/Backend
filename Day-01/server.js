const express =require('express')
const app = express()

app.get("/",(req,res)=>{
    res.send("hello world")
})
app.get("/contact",(req,res)=>{
    res.send("hello welcome to contact")
})

app.listen(3000)
