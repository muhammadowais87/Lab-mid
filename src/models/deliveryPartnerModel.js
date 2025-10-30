import mongoose from "mongoose";

// userSchema is structure and have properties of task
const deliverySchema = new mongoose.Schema(
  {
    name:String,
    city:String,
    address:String,
    contactNo:String,
    username:String,
    password:String,
  },
);

// Export model (prevent multiple re-declarations in Next.js)
export default mongoose.models.DeliveryPartners || mongoose.model("DeliveryPartners", deliverySchema);
