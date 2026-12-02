// start server
const app = require("./src/app");

app.get("/",(req,res)=>{
    res.send("hello this is server")
})

app.listen(3000,()=>{
    console.log("server is running on port 3000");
    
});
