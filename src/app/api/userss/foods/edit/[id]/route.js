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

    const data = await foodings.find({ _id:id});

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}



export async function PUT(request, { params }) {  // Correct way to extract id
  try {
    const id = params.id;
    const payload = await request.json(); // Await parsing the request body

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
    }

    await connectDB();

    const data = await foodings.findByIdAndUpdate(id, payload);

    if (!data) {
      return NextResponse.json({ success: false, error: "Food item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error updating data:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
