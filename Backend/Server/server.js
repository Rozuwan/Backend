// server
const app = require("./src/app");

// database connection
const connectDb = require("./src/db/db");
connectDb();

app.listen(3000, () => {
  console.log("server is running at port 3000");
});
