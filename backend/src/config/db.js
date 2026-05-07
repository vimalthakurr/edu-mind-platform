import mongoose from "mongoose";

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/edu_mind";

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.warn("MongoDB not connected. API will use demo in-memory data.");
    console.warn(error.message);
  }
};

export const isDbConnected = () => mongoose.connection.readyState === 1;

export default connectDB;
