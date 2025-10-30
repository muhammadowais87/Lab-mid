// MongoDB
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import restaurants from "@/models/restaurantmodel"; // Assuming you need to query restaurants

export async function GET(request) {
  const queryParams = new URL(request.url).searchParams;
  let filter = {};

  // Build case-insensitive filters and allow combining city + restaurant name
  const locationParam = queryParams.get("location");
  const restaurantParam = queryParams.get("restaurant");

  const andConditions = [];

  if (locationParam) {
    const city = locationParam.trim();
    andConditions.push({ city: { $regex: new RegExp(`^${city}$`, "i") } });
  }

  if (restaurantParam) {
    const name = restaurantParam.trim();
    // Partial, case-insensitive match on restaurant name
    andConditions.push({ name: { $regex: new RegExp(name, "i") } });
  }

  if (andConditions.length === 1) {
    filter = andConditions[0];
  } else if (andConditions.length > 1) {
    filter = { $and: andConditions };
  }

  await connectDB(); // Ensure database is connected
  const result = await restaurants.find(filter); // Fetch data based on location

  console.log(result);
  return NextResponse.json({ result }); // Return response
}
