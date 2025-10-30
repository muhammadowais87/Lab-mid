import mongoose from "mongoose";

// userSchema is structure and have properties of task
const orderSchema = new mongoose.Schema({
  user_id: mongoose.Schema.Types.ObjectId,
  foodItemIds: String,
  resto_id: mongoose.Schema.Types.ObjectId,
  deliveryBoy_id: String,
  status: String,
  mobile: String,
  amount: String,
});


// Export model (prevent multiple re-declarations in Next.js)
export default mongoose.models.orders || mongoose.model("orders", orderSchema);
