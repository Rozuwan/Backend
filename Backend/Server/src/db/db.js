const mongoose = require("mongoose");

const connectdb = async () => {
  mongoose.connect(
    // mongodb url.../(db name : roshan)
    process.env.MONGO_URI,
  );
  console.log("connected to database");
};

module.exports = connectdb;
