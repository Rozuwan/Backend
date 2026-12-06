require("dotenv").config()
const app = require("./src/app");
const PORT = 3000;

// database
const connectDB = require("./src/Database/db");
connectDB();

// server
app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
    