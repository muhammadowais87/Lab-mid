"use client";
import { useState, useEffect } from "react";
import CustomerHeader from "../_components/CustomerHeader";
import { TAX, DELIVERY_CHARGES } from "@/lib/constant";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();
    const [cartStorage, setcartStorage] = useState([]);
    const [removingItem, setRemovingItem] = useState(null);
    const [isShaking, setIsShaking] = useState(false);
    const total = cartStorage.length ? cartStorage.reduce((a, b) => a + Number(b.price), 0) : 0;

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setcartStorage(storedCart);
    }, []);

    const removeFromCart = (id) => {
        setRemovingItem(id);
        
        // Add shake animation
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
        
        setTimeout(() => {
            const updatedCart = cartStorage.filter((item) => item._id !== id);
            setcartStorage(updatedCart);
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            setRemovingItem(null);
        }, 300);
    };

    const OrderNow = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const user = JSON.parse(localStorage.getItem("user"));

        if (cart.length === 0) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
            return;
        }

        if (user) {
            router.push("/order");
        } else {
            router.push("/user-auth?order=true");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-pink-200 to-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-orange-200 to-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-200 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative z-10">
                <CustomerHeader />
                
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {cartStorage.length > 0 ? (
                        <div className="grid xl:grid-cols-4 lg:grid-cols-3 gap-8">
                            {/* Cart Items Section */}
                            <div className="xl:col-span-3 lg:col-span-2">
                                <div className="mb-8">
                                    <h1 className="text-4xl font-black bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">
                                        Your Cart
                                    </h1>
                                    <p className="text-gray-600 text-lg">
                                        {cartStorage.length} delicious item{cartStorage.length !== 1 ? 's' : ''} waiting for you
                                    </p>
                                </div>

                                <div className="grid gap-6">
                                    {cartStorage.map((item, index) => (
                                        <div 
                                            key={index} 
                                            className={`group bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden border border-white/20 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
                                                removingItem === item._id ? 'animate-pulse scale-95 opacity-50' : ''
                                            } ${isShaking ? 'animate-bounce' : ''}`}
                                        >
                                            <div className="flex flex-col sm:flex-row">
                                                <div className="sm:w-64 h-64 sm:h-48 relative overflow-hidden">
                                                    <img 
                                                        src={item.path} 
                                                        alt={item.name} 
                                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                </div>
                                                
                                                <div className="flex-1 p-6 flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-start mb-3">
                                                            <h2 className="text-2xl font-bold text-gray-900 group-hover:text-rose-600 transition-colors duration-300">
                                                                {item.name}
                                                            </h2>
                                                            <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                                Featured
                                                            </div>
                                                        </div>
                                                        <p className="text-gray-600 text-base leading-relaxed mb-4 line-clamp-2">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                    
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center">
                                                            <span className="text-3xl font-black text-gray-900">₹{item.price}</span>
                                                            <div className="ml-3 flex items-center text-sm text-gray-500">
                                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                                </svg>
                                                                15-20 mins
                                                            </div>
                                                        </div>
                                                        
                                                        <button 
                                                            onClick={() => removeFromCart(item._id)}
                                                            disabled={removingItem === item._id}
                                                            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:from-red-600 hover:to-pink-700 hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                                                        >
                                                            {removingItem === item._id ? (
                                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                                            ) : (
                                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                                </svg>
                                                            )}
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Summary Sidebar */}
                            <div className="xl:col-span-1 lg:col-span-1">
                                <div className="sticky top-24">
                                    <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                                        <div className="flex items-center mb-6">
                                            <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4">
                                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                                </svg>
                                            </div>
                                            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                                Order Summary
                                            </h3>
                                        </div>

                                        <div className="space-y-4 mb-6">
                                            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
                                                <span className="text-gray-700 font-semibold">Food Charges</span>
                                                <span className="text-xl font-bold text-gray-800">₹{total}</span>
                                            </div>
                                            
                                            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl">
                                                <div className="flex items-center">
                                                    <span className="text-gray-700 font-semibold">Tax</span>
                                                    <div className="ml-2 bg-yellow-200 text-yellow-800 px-2 py-1 rounded-lg text-xs font-bold">
                                                        {TAX}%
                                                    </div>
                                                </div>
                                                <span className="text-xl font-bold text-gray-800">₹{Math.round((total * TAX) / 100)}</span>
                                            </div>
                                            
                                            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
                                                <div className="flex items-center">
                                                    <span className="text-gray-700 font-semibold">Delivery</span>
                                                    <div className="ml-2 bg-green-200 text-green-800 px-2 py-1 rounded-lg text-xs font-bold">
                                                        Fast
                                                    </div>
                                                </div>
                                                <span className="text-xl font-bold text-gray-800">₹{DELIVERY_CHARGES}</span>
                                            </div>
                                        </div>

                                        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6"></div>

                                        <div className="p-6 bg-gradient-to-r from-rose-500 via-pink-600 to-orange-600 rounded-2xl text-white mb-6">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xl font-bold">Total Amount</span>
                                                <span className="text-3xl font-black">
                                                    ₹{Math.round(total + DELIVERY_CHARGES + (total * TAX) / 100)}
                                                </span>
                                            </div>
                                            <p className="text-pink-100 text-sm mt-2">Inclusive of all taxes</p>
                                        </div>

                                        <button
                                            onClick={OrderNow}
                                            className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:from-emerald-600 hover:to-teal-700 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98] flex items-center justify-center"
                                        >
                                            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13v6a1 1 0 001 1h9a1 1 0 001-1v-6m-4 2v4"></path>
                                            </svg>
                                            Proceed to Checkout
                                        </button>

                                        <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                            100% Secure Payment
                                        </div>
                                    </div>

                                    {/* Delivery Info Card */}
                                    <div className="mt-6 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-6 border border-white/20">
                                        <div className="flex items-center mb-4">
                                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                                </svg>
                                            </div>
                                            <h4 className="font-bold text-gray-800">Quick Delivery</h4>
                                        </div>
                                        <p className="text-gray-600 text-sm">
                                            Get your order delivered in 15-30 minutes with real-time tracking.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center min-h-[60vh]">
                            <div className="text-center bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/20 max-w-lg">
                                <div className="w-32 h-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mx-auto mb-8 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13v6a1 1 0 001 1h9a1 1 0 001-1v-6"></path>
                                    </svg>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                                <p className="text-gray-600 mb-8 text-lg">
                                    Looks like you haven't added any delicious items to your cart yet.
                                </p>
                                <button 
                                    onClick={() => router.push('/')}
                                    className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-rose-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
                                >
                                    Start Shopping
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
}