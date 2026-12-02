const express = require ("express")
const app = express()

app.use(express.json())

const users=[]

app.post("/users",(req,res)=>{
  users.push(req.body)

  res.status(201).json({
    message:"user Created successfully"
  })
})

module.exports=app