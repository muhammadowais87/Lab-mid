// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";
// import Orders from "@/models/ordersModel"; // Ensure correct model import

// // POST: Create a new order
// export async function POST(request) {
//     try {
//         await connectDB(); // Ensure database connection inside function

//         const payload = await request.json(); // Parse request data
//         const newOrder = new Orders(payload); // Correct model instantiation
//         const result = await newOrder.save(); 

//         return NextResponse.json({ success: true, data: result });
//     } catch (error) {
//         console.error("Order creation error:", error);
//         return NextResponse.json({ success: false, error: error.message }, { status: 500 });
//     }
// }

// // GET: Fetch orders by user_id
// export async function GET(request) {
//     try {
//         await connectDB(); // Ensure DB connection

//         // Correct way to extract query parameters
//         const url = new URL(request.url);
//         const id = url.searchParams.get("id"); // Fetch from query params (?id=123)

//         if (!id) {
//             return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
//         }

//         const data = await Orders.find({ user_id: id }); 
        
//         if (data.length > 0) {
//             const restoData = await Promise.all(
//                 data.map(async (item) => {
//                     let restoinfo = {};
//                     restoinfo.data = await Orders.findOne({ _id: item.resto_id }); 
//                     restoinfo.amount = item.amount; 
//                     restoinfo.status = item.status;
//                     return restoinfo;
//                 })
//             );

//             return NextResponse.json({ success: true, data: restoData });
//         }

//         return NextResponse.json({ success: true, data });
//     } catch (error) {
//         console.error("Error fetching orders:", error);
//         return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
//     }
// }




import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Orders from "@/models/ordersModel"; // Ensure correct model import
import restaurants from "@/models/restaurantmodel"; // Import restaurant model
import mongoose from "mongoose";

// POST: Create a new order
export async function POST(request) {
    try {
        await connectDB(); // Ensure database connection inside function

        const payload = await request.json(); // Parse request data
        const newOrder = new Orders(payload); // Correct model instantiation
        const result = await newOrder.save(); 

        return NextResponse.json({ success: true, data: result });
    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

// GET: Fetch orders by user_id
export async function GET(request) {
    try {
        await connectDB(); // Ensure DB connection

        // Correct way to extract query parameters
        const url = new URL(request.url);
        const id = url.searchParams.get("id"); // Fetch from query params (?id=123)

        if (!id) {
            return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
        }

        const data = await Orders.find({ user_id: id }); 
        
        if (data.length > 0) {
            const restoData = await Promise.all(
                data.map(async (item) => {
                    let restoinfo = {};

                    try {
                        // Convert resto_id to ObjectId before querying
                        const restoObjectId = new mongoose.Types.ObjectId(item.resto_id);
                        restoinfo.data = await restaurants.findOne({ _id: restoObjectId });

                        if (!restoinfo.data) {
                            console.warn(`No restaurant found for resto_id: ${item.resto_id}`);
                        }
                    } catch (error) {
                        console.error(`Invalid resto_id: ${item.resto_id}`, error);
                        restoinfo.data = null;
                    }

                    restoinfo.amount = item.amount; 
                    restoinfo.status = item.status;
                    return restoinfo;
                })
            );

            return NextResponse.json({ success: true, data: restoData });
        }

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error("Error fetching orders:", error);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}
