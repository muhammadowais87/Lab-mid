// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";
// import Orders from "@/models/ordersModel"; // Ensure correct model import
// import restaurants from "@/models/restaurantmodel"; // Import restaurant model
// import mongoose from "mongoose";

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
// export async function GET(request,content) {
//     try {
//         await connectDB(); // Ensure DB connection

//         // Correct way to extract query parameters
//         const url = new URL(request.url);
//         const id = url.searchParams.get("id"); // Fetch from query params (?id=123)

//         if (!id) {
//             return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
//         }

//         const data = await Orders.find({deliveryBoy_id: id }); 
        
//         if (data.length > 0) {
//             const restoData = await Promise.all(
//                 data.map(async (item) => {
//                     let restoinfo = {};

//                     try {
//                         // Convert resto_id to ObjectId before querying
//                         const restoObjectId = new mongoose.Types.ObjectId(item.resto_id);
//                         restoinfo.data = await restaurants.findOne({ _id: restoObjectId });

//                         if (!restoinfo.data) {
//                             console.warn(`No restaurant found for resto_id: ${item.resto_id}`);
//                         }
//                     } catch (error) {
//                         console.error(`Invalid resto_id: ${item.resto_id}`, error);
//                         restoinfo.data = null;
//                     }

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




// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";
// import Orders from "@/models/ordersModel"; // Ensure correct model import
// import restaurants from "@/models/restaurantmodel"; // Import restaurant model
// import mongoose from "mongoose";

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

// // GET: Fetch orders by deliveryBoy_id
// export async function GET(request, { params }) {
//     try {
//         await connectDB(); // Ensure DB connection

//         const { id } = params; // Extract id from dynamic route

//         if (!id) {
//             return NextResponse.json({ success: false, error: "Missing id parameter" }, { status: 400 });
//         }

//         // Fetch orders where deliveryBoy_id matches the given id
//         const orders = await Orders.find({ deliveryBoy_id: id });

//         if (orders.length > 0) {
//             const restoData = await Promise.all(
//                 orders.map(async (order) => {
//                     let restoinfo = {};

//                     try {
//                         // Convert resto_id to ObjectId before querying
//                         const restoObjectId = new mongoose.Types.ObjectId(order.resto_id);
//                         restoinfo.data = await restaurants.findOne({ _id: restoObjectId });

//                         if (!restoinfo.data) {
//                             console.warn(`No restaurant found for resto_id: ${order.resto_id}`);
//                         }
//                     } catch (error) {
//                         console.error(`Invalid resto_id: ${order.resto_id}`, error);
//                         restoinfo.data = null;
//                     }

//                     restoinfo.amount = order.amount;
//                     restoinfo.status = order.status;
//                     return restoinfo;
//                 })
//             );

//             return NextResponse.json({ success: true, data: restoData });
//         }

//         return NextResponse.json({ success: true, data: orders });
//     } catch (error) {
//         console.error("Error fetching orders:", error);
//         return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
//     }
// }




import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Orders from "@/models/ordersModel"; // Ensure correct model import
import Restaurants from "@/models/restaurantmodel"; // Import restaurant model
import DeliveryPartners from "@/models/deliveryPartnerModel"; // Explicit import to avoid missing model errors
import Users from "@/models/userModel"; // Import users model to avoid mongoose.model lookups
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

// GET: Fetch orders by deliveryBoy_id
export async function GET(request) {
    try {
        await connectDB(); // Ensure DB connection

        const url = new URL(request.url);
        const id = url.pathname.split("/").pop(); // Extract ID from URL path

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ success: false, error: "Invalid ID format" }, { status: 400 });
        }

        // First, get the delivery partner's city
        const deliveryPartner = await DeliveryPartners.findById(id);
        if (!deliveryPartner) {
            return NextResponse.json({ success: false, error: "Delivery partner not found" }, { status: 404 });
        }

        console.log("1. Delivery Partner:", {
            _id: deliveryPartner._id,
            name: deliveryPartner.name,
            city: deliveryPartner.city
        });
        
        // Optional: ensure users model is compiled (no-op query)
        await Users.findOne({ _id: deliveryPartner._id }).lean().catch(() => {});
        
        // Assigned orders for this delivery partner
        const assignedOrders = await Orders.aggregate([
            { $match: { deliveryBoy_id: id } },
            // Join with users collection
            {
                $lookup: {
                    from: 'users',
                    localField: 'user_id',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
            
            // Join with restaurants collection
            {
                $lookup: {
                    from: 'restaurants',
                    localField: 'resto_id',
                    foreignField: '_id',
                    as: 'restaurant'
                }
            },
            { $unwind: { path: '$restaurant', preserveNullAndEmptyArrays: true } },
            
            // Simple projection for debugging
            {
                $project: {
                    _id: 1,
                    amount: 1,
                    status: 1,
                    deliveryBoy_id: 1,
                    user_city: '$user.city',
                    delivery_partner_city: deliveryPartner.city,
                    restaurant: {
                        _id: '$restaurant._id',
                        name: '$restaurant.name',
                        address: '$restaurant.address',
                        city: '$restaurant.city'
                    },
                    user: {
                        _id: '$user._id',
                        name: '$user.name',
                        city: '$user.city',
                        address: '$user.address'
                    }
                }
            }
        ]);
        
        // Unassigned orders from same city (optional pool)
        const unassignedSameCity = await Orders.aggregate([
            { $match: { $or: [ { deliveryBoy_id: { $exists: false } }, { deliveryBoy_id: null }, { deliveryBoy_id: '' } ] } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'user_id',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: { path: '$user', preserveNullAndEmptyArrays: false } },
            { $match: { 'user.city': deliveryPartner.city } },
            {
                $lookup: {
                    from: 'restaurants',
                    localField: 'resto_id',
                    foreignField: '_id',
                    as: 'restaurant'
                }
            },
            { $unwind: { path: '$restaurant', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    _id: 1,
                    amount: 1,
                    status: 1,
                    deliveryBoy_id: 1,
                    restaurant: {
                        _id: '$restaurant._id',
                        name: '$restaurant.name',
                        address: '$restaurant.address',
                        city: '$restaurant.city'
                    },
                    user: {
                        _id: '$user._id',
                        name: '$user.name',
                        city: '$user.city',
                        address: '$user.address'
                    }
                }
            }
        ]);

        const combined = [...assignedOrders, ...unassignedSameCity];
        return NextResponse.json({ success: true, data: combined });

        if (!orders.length) {
            return NextResponse.json({ success: true, data: [] });
        }

        const ordersWithRestaurant = await Promise.all(
            orders.map(async (order) => {
                try {
                    const restoObjectId = new mongoose.Types.ObjectId(order.resto_id);
                    const restaurant = await Restaurants.findById(restoObjectId);

                    return {
                        order_id: order._id,
                        restaurant: restaurant ? {
                            _id: restaurant._id,
                            name: restaurant.name,
                            address: restaurant.address
                        } : null,
                        amount: order.amount,
                        status: order.status
                    };
                } catch (error) {
                    console.error(`Error fetching restaurant for resto_id: ${order.resto_id}`, error);
                    return {
                        order_id: order._id,
                        restaurant: null,
                        amount: order.amount,
                        status: order.status
                    };
                }
            })
        );

        return NextResponse.json({ success: true, data: ordersWithRestaurant });
    } catch (error) {
        console.error("Error fetching orders:", error);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}
