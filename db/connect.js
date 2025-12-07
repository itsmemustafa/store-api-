import mongoose from "mongoose";

const connectDB = (url) => {
  return mongoose.connect(url, {
    serverSelectionTimeoutMS: 10000,
  });
};
export default connectDB;
