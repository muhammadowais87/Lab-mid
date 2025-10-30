"use client";
import { useState, useEffect } from "react";

export default function Home() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const userStorage = JSON.parse(localStorage.getItem("user"));
                if (!userStorage) {
                    setError("User not found. Please log in.");
                    return;
                }

                const response = await fetch(`/api/Order?id=${userStorage._id}`);
                const data = await response.json();

                if (data.success) {
                    setOrders(data.data);
                } else {
                    setError(data.error || "Failed to fetch orders.");
                }
            } catch (err) {
                setError("Failed to fetch orders.");
            }
        };

        fetchOrders();
    }, []);

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#1c1c24] px-6 py-10">
            <div className="w-full max-w-2xl bg-[#13131a] rounded-2xl shadow-2xl p-6 text-gray-300">
                <h2 className="text-2xl font-semibold text-center text-white">My Orders</h2>

                {error && <p className="text-red-500 text-center mt-2">{error}</p>}

                {orders.length > 0 ? (
                    <ul className="mt-6 space-y-5">
                        {orders.map((order, index) => (
                            <li key={index} className="p-5 bg-[#1f1f2e] rounded-lg shadow hover:shadow-lg transition-all">
                                <p className="text-lg font-medium text-gray-400">
                                    Order ID: <span className="text-white">{order.data?._id || "Unknown"}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    Name: <span className="text-white">{order.data?.name || "Unknown"}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    Address: <span className="text-white">{order.data?.address || "Unknown"}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    Amount: <span className="text-[#dfa674] font-semibold">₹{order.amount}</span>
                                </p>
                                <p className="text-md font-semibold text-gray-400">
                                    Status: <span className="text-white">{order.status}</span>
                                </p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-400 text-center mt-6">No orders found.</p>
                )}
            </div>
        </div>
    );
}
