const app = require("./src/app");
const PORT = 3000;

// database
const connectDB = require("./src/Database/db");
connectDB();

const server = app.listen(PORT);

server.on("listening", () => console.log(`Server is running at port ${PORT}`));

server.on("error", (err) => {
  console.error(`Failed to start server: ${err.message}`);
  process.exit(1);
});
