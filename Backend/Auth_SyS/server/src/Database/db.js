const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database COnnected Successfully");
  } catch (error) {
    console.error("Database connection ERROR:", err);
  }
};

module.exports=connectDb