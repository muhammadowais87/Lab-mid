// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";
// import DeliveryPartners from "@/models/deliveryPartnerModel";

// connectDB();

// export async function GET(request, { params }) {
//   try {
//     const city = params.city; // Get city from dynamic route

//     if (!city) {
//       return NextResponse.json({ success: false, error: "Missing city parameter" }, { status: 400 });
//     }

//     let filter = { city: { $regex: new RegExp(city, "i") } };
//     const result = await DeliveryPartners.find(filter); // Use filter directly

//     return NextResponse.json({ success: true, details: result });
//   } catch (error) {
//     console.error("Error fetching data:", error);
//     return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
//   }
// }



import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import DeliveryPartners from "@/models/deliveryPartnerModel";

connectDB();

export async function GET(request, { params }) {
  try {
    const { city } = params;  // Extract city from params
    
    if (!city) {
      return NextResponse.json({ success: false, error: "Missing city parameter" }, { status: 400 });
    }

    // Normalize the city (case insensitive search)
    const normalizedCity = city.trim().toLowerCase();
    console.log("Searching delivery partners for city:", normalizedCity);

    const filter = { city: { $regex: new RegExp(`^${normalizedCity}$`, "i") } };  // Case-insensitive search
    const result = await DeliveryPartners.find(filter);

    if (!result.length) {
      return NextResponse.json({ success: false, error: "No delivery partners found" });
    }

    return NextResponse.json({ success: true, result });

  } catch (error) {
    console.error("Error fetching delivery partners:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
