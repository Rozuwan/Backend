require("dotenv").config();
const app = require("./src/app");
const PORT = 3000;
// database connect
const connectDb = require("./src/Database/db");
connectDb();

app.listen(
  (PORT,
  () => {
    console.log(`Server is running at port ${PORT}`);
  }),
);
