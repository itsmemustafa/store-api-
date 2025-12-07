import dotenv from "dotenv";
dotenv.config();
import fs from "fs";
import path from "path";
import connectDB from "./db/connect.js";
import Product from "./model/shcema.js";
import mongoose from "mongoose";

const jsonPath = path.resolve("./products.json");
const jsonProducts = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

const start = async () => {
  try {
    await connectDB(process.env.MONGO_API);
    await Product.deleteMany();
    await Product.create(jsonProducts);
    console.log("Products added successfully!");
    mongoose.disconnect();
  
  } catch (err) {
    console.error("Error while populating DB:", err);
    mongoose.disconnect();
  }
};

start(); 
