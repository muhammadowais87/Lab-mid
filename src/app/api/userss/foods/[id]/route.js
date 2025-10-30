import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import foodings from "@/models/foodsModel";
import mongoose from "mongoose";

connectDB();

export async function GET(request, content) {
  try {
    const id  = content.params.id; // Get id from dynamic route

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
    }

    await connectDB(); // Ensure DB is connected

    const data = await foodings.find({ resto_id:id});  //fetch all foods according to restaurant id

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}


export async function DELETE(request, content) {
  try {
    const id = content.params.id; // Get id from dynamic route
    let success = false;

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
    }

    await connectDB(); // Ensure DB is connected

    const result = await foodings.deleteOne({ _id: id });

    if (result.deletedCount > 0) {
      success = true;
    }

    return NextResponse.json({ result, success });
  } catch (error) {
    console.error("Error deleting food item:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}



