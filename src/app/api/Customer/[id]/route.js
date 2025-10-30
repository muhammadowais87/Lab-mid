import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import foodings from "@/models/foodsModel";
import restaurants from "@/models/restaurantmodel";
import mongoose from "mongoose";

connectDB();

export async function GET(request, content) {
  try {
    const id  = content.params.id; // Get id from dynamic route

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
    }

    const foodItems = await foodings.find({ resto_id:id}); 
    const details = await restaurants.findOne({_id:id}); 

    return NextResponse.json({ success: true, details,foodItems });
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
