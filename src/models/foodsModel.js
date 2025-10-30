import mongoose from "mongoose";

// userSchema is structure and have properties of task
const foodSchema = new mongoose.Schema(
  {
    name:String,
    price:String,
    path:String,
    description:String,
    resto_id:mongoose.Schema.Types.ObjectId
  },
);

// Export model (prevent multiple re-declarations in Next.js)
export default mongoose.models.foodings || mongoose.model("foodings", foodSchema);
