const mongoose = require('mongoose');

const dbconnection = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB connection failed", error);
    // process.exit(1);
  }
};
module.exports = dbconnection;
