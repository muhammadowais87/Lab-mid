import mongoose from "mongoose";

// userSchema is structure and have properties of task
const userSchema = new mongoose.Schema(
  {
    name:String,
    email:String,
    city:String,
    address:String,
    mobile:String,
    password:String,
    confirmpassword:String,

  },
);

// Export model (prevent multiple re-declarations in Next.js)
export default mongoose.models.users || mongoose.model("users", userSchema);
