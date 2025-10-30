"use client";

import { useState } from "react";

export default function AddFoodItem(props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [path, setPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    let resto_id;

    const restaurantData = JSON.parse(localStorage.getItem("restaurantUser"));
    if (restaurantData) {
      resto_id = restaurantData._id;
    }

    // Validation
    if (!name || !price || !path || !description) {
      setError("All fields are required.");
      return;
    }

    try {
      let response = await fetch("/api/userss/foods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price: Number(price), path, description, resto_id }), // Convert price to number
      });

      let data = await response.json();
      console.log("Response:", data);

      if (data.success) {
        alert("Product added successfully!");
        if (props.setShowAddFood) {
          props.setShowAddFood(false);
        }
      } else {
        setError("Failed to add product. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#1c1c24] text-white px-4">
      <div className="bg-[#13131a] p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-[#FFD700] mb-4">
          Add Product
        </h2>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 border border-gray-700 rounded bg-[#1c1c24] text-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            className="w-full p-3 border border-gray-700 rounded bg-[#1c1c24] text-white"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="text"
            placeholder="Image Path"
            className="w-full p-3 border border-gray-700 rounded bg-[#1c1c24] text-white"
            value={path}
            onChange={(e) => setPath(e.target.value)}
          />
          <textarea
            placeholder="Description"
            className="w-full p-3 border border-gray-700 rounded bg-[#1c1c24] text-white"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          
          <button
            type="submit"
            className="w-full bg-[#FFD700] text-black font-semibold py-2 rounded-lg hover:bg-[#e6c200] transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
