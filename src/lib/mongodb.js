import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    const { connection } = await mongoose.connect(process.env.MONGO_DB_URI, {
      dbName: "ProductDB",
      
    });
    console.log("✅ MongoDB Connected:", connection.host);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
  }
};
