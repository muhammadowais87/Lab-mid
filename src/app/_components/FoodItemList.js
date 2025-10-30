"use client";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
const FoodItemList = () => {
  const [foods, setFoods] = useState([
    {
      _id: "dummy-1",
      name: "Classic Burger",
      price: 499,
      description: "Juicy beef patty with cheese and fresh veggies",
      path:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60",
    },
    {
      _id: "dummy-2",
      name: "Chicken Biryani",
      price: 699,
      description: "Aromatic rice with tender chicken and spices",
      path:
        "https://images.unsplash.com/photo-1645119755929-c6944bde2d3f?w=400&auto=format&fit=crop&q=60",
    },
    {
      _id: "dummy-3",
      name: "Margherita Pizza",
      price: 899,
      description: "Classic pizza with tomato, mozzarella, and basil",
      path:
        "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=400&auto=format&fit=crop&q=60",
    },
  ]);
  const router = useRouter();

  // Load food items from API
  const LoadFoodItems = async () => {
    try {
      const storedData = JSON.parse(localStorage.getItem("restaurantUser"));
      const resto_id = storedData?._id;
      let response;
      if (resto_id) {
        response = await fetch(`/api/userss/foods/${resto_id}`);
      }
      if (response && response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setFoods(data.data);
          return;
        }
      }
      // Fallback dummy data
      setFoods([
        {
          _id: "dummy-1",
          name: "Classic Burger",
          price: 499,
          description: "Juicy beef patty with cheese and fresh veggies",
          path:
            "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60",
        },
        {
          _id: "dummy-2",
          name: "Chicken Biryani",
          price: 699,
          description: "Aromatic rice with tender chicken and spices",
          path:
            "https://images.unsplash.com/photo-1645119755929-c6944bde2d3f?w=400&auto=format&fit=crop&q=60",
        },
        {
          _id: "dummy-3",
          name: "Margherita Pizza",
          price: 899,
          description:
            "Classic pizza with tomato, mozzarella, and basil",
          path:
            "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=400&auto=format&fit=crop&q=60",
        },
      ]);
    } catch (error) {
      console.error("Error loading food items:", error);
      // Fallback dummy data
      setFoods([
        {
          _id: "dummy-1",
          name: "Classic Burger",
          price: 499,
          description: "Juicy beef patty with cheese and fresh veggies",
          path:
            "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60",
        },
        {
          _id: "dummy-2",
          name: "Chicken Biryani",
          price: 699,
          description: "Aromatic rice with tender chicken and spices",
          path:
            "https://images.unsplash.com/photo-1645119755929-c6944bde2d3f?w=400&auto=format&fit=crop&q=60",
        },
        {
          _id: "dummy-3",
          name: "Margherita Pizza",
          price: 899,
          description:
            "Classic pizza with tomato, mozzarella, and basil",
          path:
            "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=400&auto=format&fit=crop&q=60",
        },
      ]);
    }
  };

  // Delete food item
  const deleteFoodItem = async (id) => {

    try {
      const response = await fetch(`/api/userss/foods/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (data.success) {
        LoadFoodItems();
        alert("Food item deleted successfully.");
      } else {
        console.error("Failed to delete food item:", data);
        alert("Failed to delete food item.");
      }
    } catch (error) {
      console.error("Error deleting food item:", error);
      alert("Error deleting food item.");
    }
  };

  useEffect(() => {
    LoadFoodItems();
  }, []);

  return (
    <table className="border-collapse w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">S.N</th>
          <th className="border p-2">Name</th>
          <th className="border p-2">Price</th>
          <th className="border p-2">Description</th>
          <th className="border p-2">Image</th>
          <th className="border p-2">Operations</th>
        </tr>
      </thead>
      <tbody>
        {foods.length > 0 ? (
          foods.map((item, index) => (
            <tr key={item._id} className="text-center">
              <td className="border p-2">{index + 1}</td>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">${item.price}</td>
              <td className="border p-2">{item.description}</td>
              <td className="border p-2">
                <img
                  src={item.path}
                  alt={item.name}
                  className="h-12 w-12 object-cover mx-auto"
                />
              </td>
              <td className="border p-2 space-x-2">
                <button
                  onClick={() => router.push(`/restaurant/dashboard/${item._id}`)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => deleteFoodItem(item._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="border p-4 text-center">
              No data available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default FoodItemList;