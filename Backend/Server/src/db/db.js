const mongoose = require("mongoose");

const connectdb = async () => {
  mongoose.connect(
    "mongodb+srv://pahariroshan:dQWSnm7xqfDCIneY@learnbackend.7ygf5bf.mongodb.net/roshan",
  );
  console.log("connected to database");
};

module.exports = connectdb;
