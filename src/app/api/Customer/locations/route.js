// Mongodb
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import restaurants from "@/models/restaurantmodel";

export async function GET() {
  await connectDB(); // Ensure database is connected
  let data = await restaurants.find({}, { city: 1, _id: 0 }); // Fetch only city field
  let result = [...new Set(data.map((item) => 
    item.city.charAt(0).toUpperCase() + item.city.slice(1).toLowerCase()
  ))]; // Capitalize first letter of each city

  console.log(result);
  return NextResponse.json({ result }); // Return response
}



