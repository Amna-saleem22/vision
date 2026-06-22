import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/hotelBooking";
    await mongoose.connect(mongoUri);
    console.log("MongoDB Connected Successfully ✅");
  } catch (error) {
    console.log("MongoDB Error ❌", error);
    process.exit(1);
  }
};

export default connectDB;
