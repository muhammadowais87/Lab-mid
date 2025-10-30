// MongoDB
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Users from "@/models/userModel"; 

connectDB(); 

export async function GET() {
  await connectDB(); 
  const data = await Users.find();  
  console.log(data);
  return NextResponse.json({ result: data }); 
}

export async function POST(request) {
  try {
    await connectDB(); 

    const payload = await request.json();  
    let result;

    if (payload.login) {
      result = await Users.findOne({ email: payload.email, password: payload.password }) 
    } else {
      const newUser = new Users(payload);  
      result = await newUser.save();  
    }

    return NextResponse.json({ success: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
