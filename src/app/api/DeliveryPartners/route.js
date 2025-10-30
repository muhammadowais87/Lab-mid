// MongoDB
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import DeliveryPartners from "@/models/deliveryPartnerModel"; 

connectDB(); 

export async function GET() {
  await connectDB(); 
  const data = await DeliveryPartners.find();  
  console.log(data);
  return NextResponse.json({ result: data }); 
}

export async function POST(request) {
  try {
    await connectDB(); 

    const payload = await request.json();  
    let result;

    if (payload.login) {
      result = await DeliveryPartners.findOne({ username: payload.username, password: payload.password }) 
    } else {
      const newUser = new DeliveryPartners(payload);  
      result = await newUser.save();  
    }

    return NextResponse.json({ success: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
