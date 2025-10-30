import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: String,
  city: String,
  address: String,
  contactNo: String,
  username: String,
  email: String,
  password: String,
  image: String, // ✅ This will store the image URL or file path
});

// Export model (prevent multiple re-declarations in Next.js)
export default mongoose.models.restaurants || mongoose.model("restaurants", restaurantSchema);
