"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function UpdateFoodItem() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [path, setPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { id } = useParams(); // Get food ID from URL params

  // Fetch existing food data when component mounts
  useEffect(() => {
    const fetchFoodItem = async () => {
      try {
        let response = await fetch(`/api/userss/foods/edit/${id}`);
        let data = await response.json();

        if (data.success && data.data.length > 0) { // Ensure data is not empty
          const item = data.data[0]; // Assuming data is an array
          setName(item.name);
          setPrice(item.price);
          setPath(item.path);
          setDescription(item.description);
        } else {
          console.error("Failed to load food item:", data);
          alert("Failed to load food item.");
        }
      } catch (error) {
        console.error("Error loading food item:", error);
        alert("Failed to load food item.");
      }
    };

    if (id) {
      fetchFoodItem();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name || !price || !path || !description) {
      setError("All fields are required.");
      return;
    }

    try {
      let response = await fetch(`/api/userss/foods/edit/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price: Number(price), path, description }),
      });

      let data = await response.json();
      console.log("Response:", data);

      if (data.success) {
        alert("Product updated successfully!");
        router.push("/restaurant/dashboard"); // Redirect to the dashboard
      } else {
        setError("Failed to update product. Please try again.");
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
          Update Product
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
            Update
          </button>

          <button 
            type="button" 
            onClick={() => router.push("/restaurant/dashboard")}
            className="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-500 transition duration-300 mt-2"
          >
            Back to Food List
          </button>
        </form>
      </div>
    </div>
  );
}
