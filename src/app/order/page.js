"use client";
import { useState, useEffect } from "react";
import CustomerHeader from "../_components/CustomerHeader";
import { TAX, DELIVERY_CHARGES } from "@/lib/constant";
import { useRouter } from "next/navigation";

export default function Home() {
  const [cartStorage, setCartStorage] = useState([]);
  const [userDetails, setUserDetails] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUserDetails(storedUser);

    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartStorage(storedCart);
  }, []);

  const total = cartStorage?.length
    ? cartStorage.reduce((a, b) => a + Number(b.price), 0)
    : 0;

  const OrderNow = async () => {
    if (!userDetails) {
      setError("User details not found. Please log in.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const user_id = userDetails._id;
      const city = userDetails.city?.trim().toLowerCase();
      const foodItemIds = cart.map((item) => item._id).toString();

      console.log("User city (before API request):", city);

      const response = await fetch(`/api/DeliveryPartner/${encodeURIComponent(city)}`);
      const deliveryData = await response.json();

      console.log("Delivery API Response:", deliveryData);

      if (!deliveryData.success || !deliveryData.result || !deliveryData.result.length) {
        setError("No delivery partners available in your city.");
        setIsLoading(false);
        return;
      }

      const deliveryBoyids = deliveryData.result.map((item) => item._id);
      const deliveryBoy_id = deliveryBoyids[Math.floor(Math.random() * deliveryBoyids.length)];
      console.log("Assigned Delivery Partner ID:", deliveryBoy_id);

      const resto_id = cart[0]?.resto_id;

      const orderDetails = {
        user_id,
        resto_id,
        foodItemIds,
        deliveryBoy_id,
        status: "confirm",
        amount: total + (total * TAX) / 100 + DELIVERY_CHARGES,
      };

      const orderResponse = await fetch("/api/Order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderDetails),
      });

      const orderData = await orderResponse.json();
      console.log("Order API Response:", orderData);

      if (orderData.success) {
        setOrderSuccess(true);
        setTimeout(() => {
          localStorage.removeItem("cart");
          setCartStorage([]);
          router.push("my-profile");
        }, 2000);
      } else {
        setError("Failed to confirm order. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md w-full animate-pulse">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto mb-6 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 mb-4">Redirecting to your profile...</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-yellow-200 to-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        <CustomerHeader removecartStorage={cartStorage} />

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {userDetails ? (
            <div className="grid lg:grid-cols-5 gap-8">
              {/* User Details Card */}
              <div className="lg:col-span-3">
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                    </div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                      Delivery Information
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="group">
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Full Name</label>
                      <div className="mt-2 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border-2 border-transparent group-hover:border-indigo-200 transition-all duration-300">
                        <p className="text-lg font-semibold text-gray-800">{userDetails.name}</p>
                      </div>
                    </div>

                    <div className="group">
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Delivery Address</label>
                      <div className="mt-2 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border-2 border-transparent group-hover:border-indigo-200 transition-all duration-300">
                        <p className="text-lg font-semibold text-gray-800">{userDetails.address}</p>
                      </div>
                    </div>

                    <div className="group">
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Contact Number</label>
                      <div className="mt-2 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border-2 border-transparent group-hover:border-indigo-200 transition-all duration-300">
                        <p className="text-lg font-semibold text-gray-800">{userDetails.mobile}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary Card */}
              <div className="lg:col-span-2">
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 sticky top-24">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                      Order Summary
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
                      <span className="text-gray-700 font-medium">Food Charges</span>
                      <span className="text-xl font-bold text-gray-800">${total.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl">
                      <span className="text-gray-700 font-medium">Tax ({TAX}%)</span>
                      <span className="text-xl font-bold text-gray-800">${((total * TAX) / 100).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
                      <span className="text-gray-700 font-medium">Delivery Charges</span>
                      <span className="text-xl font-bold text-gray-800">${DELIVERY_CHARGES.toFixed(2)}</span>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6"></div>

                    <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl text-white">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">Total Amount</span>
                        <span className="text-2xl font-black">
                          ${(total + (total * TAX) / 100 + DELIVERY_CHARGES).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-2xl">
                      <p className="text-red-600 font-medium text-center">{error}</p>
                    </div>
                  )}

                  <button
                    onClick={OrderNow}
                    disabled={isLoading}
                    className={`w-full mt-6 py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform ${
                      isLoading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98]"
                    } text-white shadow-xl`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Processing Order...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13v6a1 1 0 001 1h9a1 1 0 001-1v-6m-4 2v4"></path>
                        </svg>
                        Place Order Now
                      </div>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                    Secure & encrypted payment
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center border border-white/20">
                <div className="w-20 h-20 bg-gradient-to-r from-red-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.996-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Authentication Required</h2>
                <p className="text-gray-600 mb-6">Please log in to continue with your order</p>
                <button 
                  onClick={() => router.push('/login')}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-3 rounded-2xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                >
                  Go to Login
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
      `}</style>
    </div>
  );
}