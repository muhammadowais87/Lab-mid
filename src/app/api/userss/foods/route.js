// Mongodb
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import foodings from "@/models/foodsModel"; // Ensure correct naming

connectDB(); // Connect once at the top

export async function POST(request) {
    try {
        const payload = await request.json();  // Store all data in payload from add food form
        let success = false;
        const food = new foodings(payload);
        const result = await food.save(); // Correctly declare result with const
        if(result)
        {
           success = true;
        }
        return NextResponse.json({ success, data: result });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
