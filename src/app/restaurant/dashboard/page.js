"use client";
import { useState } from "react";
import ResFooter from "@/app/_components/ResFooter";
import ResHeader from "@/app/_components/ResHeader";
import AddFoodItem from "@/app/_components/AddFoodItem";
import FoodItemList from "@/app/_components/FoodItemList";

export default function Dashboard() {
  const [showAddFood, setShowAddFood] = useState(false);

  return (
    <div className="min-h-screen bg-[#1c1c24] text-white">
      <ResHeader />

      {/* Toggle Buttons */}
      <div className="flex justify-center space-x-4 my-6">
        <button
          onClick={() => setShowAddFood(false)}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            !showAddFood
              ? "bg-[#FFD700] text-black"
              : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setShowAddFood(true)}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            showAddFood
              ? "bg-[#FFD700] text-black"
              : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          Add Food
        </button>
      </div>

      {/* Conditional Rendering */}
      <div className="container mx-auto p-4">
        {showAddFood ? (
          <AddFoodItem setShowAddFood={setShowAddFood} />
        ) : (
          <FoodItemList />
        )}
      </div>

      <ResFooter />
    </div>
  );
}
