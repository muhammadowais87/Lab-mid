// Mongodb
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import restaurants from "@/models/restaurantmodel";

connectDB();

export async function GET() {

  await connectDB(); // Ensure database is connected
  const data = await restaurants.find(); // Fetch users from DB
  console.log(data);
  return NextResponse.json({ result: data }); // Return response
}

// check data sending from signup form is coming so that paramater name request

export async function POST(request) {
  try {
    await connectDB(); // Ensure database is connected

    const payload = await request.json();  // store all data in payload that we sent from signup form
    let result;
    if (payload.login) {
      result = await restaurants.findOne({ email: payload.email, password: payload.password }) //find one will find only one result from db
    }
    // Frontend: Sends a login request with email, password, and login: true to the /api/userss endpoint.
    // Backend: Checks if login: true and looks up the user in the restaurants collection using findOne({ email, password }).
    else {
      const restaurant = new restaurants(payload);
      result = await restaurant.save(); // Await saving to the database

    }

    return NextResponse.json({ success: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}




// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";
// import restaurants from "@/models/restaurantmodel";
// import fs from "fs";
// import path from "path";

// // Ensure DB is connected
// connectDB();

// // Set up upload directory
// const uploadDir = "./public/uploads";
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// // Function to process FormData manually
// async function parseFormData(request) {
//   const formData = await request.formData();
//   const payload = {};

//   for (const [key, value] of formData.entries()) {
//     if (value instanceof Blob) {
//       // Handle image file
//       const buffer = await value.arrayBuffer();
//       const fileName = `${Date.now()}-${value.name}`;
//       const filePath = path.join(uploadDir, fileName);
//       await fs.promises.writeFile(filePath, Buffer.from(buffer));
//       payload["image"] = `/uploads/${fileName}`;
//     } else {
//       payload[key] = value;
//     }
//   }

//   return payload;
// }

// export async function GET() {
//   await connectDB();
//   const data = await restaurants.find();
//   return NextResponse.json({ result: data });
// }

// export async function POST(request) {
//   try {
//     await connectDB();

//     let payload;
//     if (request.headers.get("content-type")?.includes("multipart/form-data")) {
//       payload = await parseFormData(request);
//     } else {
//       payload = await request.json();
//     }

//     let result;
//     if (payload.login === "true" || payload.login === true) {
//       // Login Logic
//       const user = await restaurants.findOne({ email: payload.email, password: payload.password });

//       if (!user) {
//         return NextResponse.json({ success: false, error: "Invalid email or password" });
//       }

//       return NextResponse.json({ success: true, user });
//     } else {
//       // Signup Logic
//       const restaurant = new restaurants({
//         name: payload.name,
//         city: payload.city,
//         address: payload.address,
//         contactNo: payload.contactNo,
//         username: payload.username,
//         email: payload.email,
//         password: payload.password,
//         image: payload.image || "", // Save image path if exists
//       });

//       result = await restaurant.save();
//     }

//     return NextResponse.json({ success: true, result });
//   } catch (error) {
//     console.error("Error:", error);
//     return NextResponse.json({ success: false, error: error.message }, { status: 500 });
//   }
// }
