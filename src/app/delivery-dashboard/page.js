"use client";
import { useState, useEffect } from "react";

export default function Home() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const userStorage = JSON.parse(localStorage.getItem('deliveryPartner'));
                if (!userStorage?._id) {
                    setError("User not found. Please log in.");
                    return;
                }

                const response = await fetch(`/api/orders/${userStorage._id}`);
                if (!response.ok) throw new Error("Failed to fetch orders.");

                const data = await response.json();
                if (data.success) {
                    // Map the response to match the expected format
                    const formattedOrders = data.data.map(order => ({
                        ...order,
                        restaurant: order.restaurant || {},
                        order_id: order._id
                    }));
                    setOrders(formattedOrders);
                } else {
                    setError(data.error || "Error fetching orders.");
                }
            } catch (err) {
                setError("Failed to see delivery partner order details.");
            }
        };

        fetchOrders();
    }, []);

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#1c1c24] px-6 py-10">
            <div className="w-full max-w-3xl bg-[#13131a] rounded-2xl shadow-2xl p-6 text-gray-300">
                <h2 className="text-2xl font-semibold text-center text-white">Delivery Partner Orders</h2>

                {error && <p className="text-red-500 text-center mt-2">{error}</p>}

                {orders.length > 0 ? (
                    <ul className="mt-6 space-y-5">
                        {orders.map((order) => (
                            <li key={order.order_id} className="p-5 bg-[#1f1f2e] rounded-lg shadow hover:shadow-lg transition-all">
                                <p className="text-lg font-medium text-gray-400">
                                    Order ID: <span className="text-white">{order.order_id}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    Restaurant: <span className="text-white">{order.restaurant?.name || "Unknown"}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    Restaurant Address: <span className="text-white">{order.restaurant?.address || "Unknown"}</span>
                                </p>
                                <p className="text-md text-gray-400">
                                    User Address: <span className="text-white">{order.user?.address || "Unknown"}</span>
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
