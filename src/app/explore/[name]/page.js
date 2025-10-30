"use client";
import CustomerHeader from "@/app/_components/CustomerHeader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaMapMarkerAlt, FaPhoneAlt, FaStar, FaShoppingCart, FaHeart, FaArrowLeft, FaUtensils, FaClock, FaTag } from "react-icons/fa";

export default function RestaurantDetail(props) {
    const [restaurantDetails, setRestaurantDetails] = useState({});
    const [foodItems, setFoodItems] = useState([]);
    const [cartItems, setcartItems] = useState([]);
    const [cartStorage, setcartStorage] = useState(
        JSON.parse(localStorage.getItem("cart")) || []
    );
    const [cartIds, setcartIds] = useState(() =>
        cartStorage ? cartStorage.map((item) => item._id) : []
    );
    const [removeCart, setremoveCart] = useState();
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const router = useRouter();
    const searchParams = props.searchParams;
    const id = searchParams?.id;

    useEffect(() => {
        if (id) {
            loadRestoDetails();
        }
    }, [id]);

    const loadRestoDetails = async () => {
        setLoading(true);
        try {
            let response = await fetch(`/api/Customer/${id}`);
            const data = await response.json();
            if (data.success) {
                setRestaurantDetails(data.details);
                setFoodItems(data.foodItems);
            } else {
                console.error("Failed to fetch restaurant details:", data);
            }
        } catch (error) {
            console.error("Error fetching restaurant details:", error);
        } finally {
            setLoading(false);
        }
    };

    const AddCart = (item) => {
        setcartItems(item);
        let localCartIds = [...cartIds, item._id];
        setcartIds(localCartIds);
        setcartStorage([...cartStorage, item]);
        localStorage.setItem("cart", JSON.stringify([...cartStorage, item]));
        setremoveCart();
    };

    const removeFromCart = (id) => {
        setremoveCart(id);
        let localIds = cartIds.filter(item => item !== id);
        let updatedCart = cartStorage.filter(item => item._id !== id);
        setcartIds(localIds);
        setcartStorage(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const toggleFavorite = (itemId) => {
        setFavorites(prev => 
            prev.includes(itemId) 
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]
        );
    };

    const goBackHome = () => {
        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600">Loading restaurant details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
            {/* Enhanced Restaurant Header */}
            <div className="relative">
                <div 
                    className="w-full h-[400px] flex flex-col items-center justify-center text-white text-center bg-cover bg-center relative"
                    style={{ 
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('${restaurantDetails?.image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=60"}')`
                    }}
                >
                    <div className="relative z-10 max-w-4xl mx-auto px-6">
                        <h1 className="text-5xl lg:text-7xl font-bold drop-shadow-2xl mb-4 animate-fadeIn">
                            {restaurantDetails?.name}
                        </h1>
                        <p className="text-xl lg:text-2xl drop-shadow-lg text-gray-200 mb-8 leading-relaxed">
                            {restaurantDetails?.description || "Experience authentic flavors and exceptional dining"}
                        </p>

                        {/* Restaurant Info Cards */}
                        <div className="flex flex-wrap justify-center gap-6 mt-8">
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <FaMapMarkerAlt className="text-red-400" />
                                <span className="text-sm font-medium">{restaurantDetails?.city}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <FaPhoneAlt className="text-blue-400" />
                                <span className="text-sm font-medium">{restaurantDetails?.contactNo}</span>
                            </div>
                           
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-red-600/30 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>
            </div>

            <CustomerHeader cartdata={cartItems} removeCart={removeCart} />

            {/* Enhanced Food Menu Section */}
            <div className="max-w-7xl mx-auto py-16 px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-4">
                        Our <span className="text-red-600">Menu</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover our carefully crafted dishes made with the finest ingredients and authentic recipes
                    </p>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Food Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {foodItems.length > 0 ? (
                        foodItems.map((item, index) => (
                            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-100">
                                <div className="relative overflow-hidden">
                                    <img 
                                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                                        src={item.path || "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&auto=format&fit=crop&q=60"} 
                                        alt={item.name}
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&auto=format&fit=crop&q=60";
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    
                                    {/* Favorite button */}
                                    <button
                                        className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-300"
                                        onClick={() => toggleFavorite(item._id)}
                                    >
                                        <FaHeart 
                                            className={`text-lg ${
                                                favorites.includes(item._id) 
                                                    ? 'text-red-500' 
                                                    : 'text-gray-400 hover:text-red-500'
                                            } transition-colors duration-300`}
                                        />
                                    </button>

                                    {/* Price badge */}
                                    <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold">
                                        ${item.price}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-800 group-hover:text-red-600 transition-colors duration-300 mb-3">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-600 mb-4 leading-relaxed">
                                        {item.description || "Delicious and carefully prepared with authentic flavors"}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                            <FaTag className="text-xs" />
                                            Fresh
                                        </span>
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                            <FaUtensils className="text-xs" />
                                            Popular
                                        </span>
                                    </div>

                                    {/* Add to Cart Button */}
                                    {cartIds.includes(item._id) ? (
                                        <button 
                                            onClick={() => removeFromCart(item._id)} 
                                            className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                                        >
                                            <FaShoppingCart />
                                            Remove from Cart
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => AddCart(item)} 
                                            className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                                        >
                                            <FaShoppingCart />
                                            Add to Cart
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <FaUtensils className="text-4xl text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No menu items available</h3>
                            <p className="text-gray-500">Please check back later for our delicious offerings</p>
                        </div>
                    )}
                </div>

                {/* Restaurant Info Section */}
                <div className="mt-20 bg-white rounded-2xl shadow-xl p-8">
                    <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Restaurant Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="text-center p-6 bg-red-50 rounded-xl">
                            <FaMapMarkerAlt className="text-3xl text-red-600 mx-auto mb-3" />
                            <h4 className="font-semibold text-gray-800 mb-2">Location</h4>
                            <p className="text-gray-600">{restaurantDetails?.address}</p>
                            <p className="text-gray-600">{restaurantDetails?.city}</p>
                        </div>
                        <div className="text-center p-6 bg-blue-50 rounded-xl">
                            <FaPhoneAlt className="text-3xl text-blue-600 mx-auto mb-3" />
                            <h4 className="font-semibold text-gray-800 mb-2">Contact</h4>
                            <p className="text-gray-600">{restaurantDetails?.contactNo}</p>
                        </div>
                        <div className="text-center p-6 bg-green-50 rounded-xl">
                            <FaClock className="text-3xl text-green-600 mx-auto mb-3" />
                            <h4 className="font-semibold text-gray-800 mb-2">Delivery Time</h4>
                            <p className="text-gray-600">30-45 minutes</p>
                        </div>
                        <div className="text-center p-6 bg-yellow-50 rounded-xl">
                            <FaStar className="text-3xl text-yellow-600 mx-auto mb-3" />
                            <h4 className="font-semibold text-gray-800 mb-2">Rating</h4>
                            <p className="text-gray-600">4.8/5.0 ⭐</p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 1s ease-out;
                }
            `}</style>
        </div>
    );
}