"use client";
import { useState, useEffect, useRef } from "react";
import CustomerHeader from "./_components/CustomerHeader";
import ResFooter from "./_components/ResFooter";
import { useRouter } from "next/navigation";
import { FaMapMarkerAlt, FaPhoneAlt, FaUtensils, FaSearch, FaStar, FaHeart } from "react-icons/fa";

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const router = useRouter();

  // Refs for scrolling to sections
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const menuRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    loadLocations();
    // Default city from logged-in user (if available)
    try {
      const userStorage = JSON.parse(localStorage.getItem("user"));
      const defaultCity = userStorage?.city;
      if (defaultCity) {
        setSelectedLocation(defaultCity);
        loadRestaurants({ location: defaultCity });
        return;
      }
    } catch (_) {}
    loadRestaurants();
  }, []);

  useEffect(() => {
    if (selectedLocation) {
      loadRestaurants({ location: selectedLocation });
    }
  }, [selectedLocation]);

  const loadLocations = async () => {
    try {
      const response = await fetch("/api/Customer/locations");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.result) {
        setLocations(data.result);
      } else {
        console.error("Failed to fetch locations:", data);
      }
    } catch (error) {
      console.error("Error fetching locations:", error.message);
    }
  };

  const loadRestaurants = async (params = {}) => {
    let url = "/api/Customer";
    const query = new URLSearchParams();
    if (params.location) {
      query.set("location", params.location);
    }
    if (params.restaurant) {
      query.set("restaurant", params.restaurant);
    }
    const qs = query.toString();
    if (qs) url += `?${qs}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.result) {
        setRestaurants(data.result);
      } else {
        console.error("Failed to fetch restaurants:", data);
      }
    } catch (error) {
      console.error("Error fetching restaurants:", error.message);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    loadRestaurants({ location: selectedLocation, restaurant: value });
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleFavorite = (restaurantId) => {
    setFavorites(prev => 
      prev.includes(restaurantId) 
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Enhanced Navbar */}
      <nav className="fixed top-0 left-0 w-full h-20 bg-white/90 backdrop-blur-lg shadow-xl flex justify-between px-6 lg:px-12 items-center z-50 transition-all duration-300">
        <div className="flex items-center gap-2">
          <FaUtensils className="text-2xl text-red-600" />
          <h1 className="text-2xl md:text-3xl text-gray-800 font-bold tracking-wide">
            D.E.S.I.<span className="text-red-600">BITE</span>
          </h1>
        </div>
        
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex gap-8 text-gray-700 font-semibold">
            <li 
              className="cursor-pointer hover:text-red-600 transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-red-50"
              onClick={() => scrollToSection(homeRef)}
            >
              Home
            </li>
            <li 
              className="cursor-pointer hover:text-red-600 transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-red-50"
              onClick={() => scrollToSection(aboutRef)}
            >
              About
            </li>
            <li 
              className="cursor-pointer hover:text-red-600 transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-red-50"
              onClick={() => scrollToSection(menuRef)}
            >
              Menu
            </li>
            <li 
              className="cursor-pointer hover:text-red-600 transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-red-50"
              onClick={() => scrollToSection(contactRef)}
            >
              Contact
            </li>
          </ul>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button className="text-gray-700 hover:text-red-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section 
        ref={homeRef}
        className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-6 lg:px-16 py-20 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://plus.unsplash.com/premium_photo-1695762436987-1cf827e5f1dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fGJ1cmdlcmFpfGVufDB8MHwwfHx8MA%3D%3D')",
        }}
      >
        <div className="relative z-10 text-white max-w-4xl animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Discover Amazing Flavors
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-200 leading-relaxed">
            Experience the best restaurants and cuisines in your city with just a click
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
              onClick={() => scrollToSection(menuRef)}
            >
              Explore Restaurants
            </button>
            <button 
              className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-gray-800 text-white font-semibold rounded-full transition-all duration-300"
              onClick={() => scrollToSection(aboutRef)}
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-red-600/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About <span className="text-red-600">DesiBite</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We connect food lovers with the best local restaurants, bringing authentic flavors and amazing dining experiences right to your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-200 transition-colors">
                <FaUtensils className="text-3xl text-red-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Quality Food</h3>
              <p className="text-gray-600">Curated selection of the best restaurants with top-quality ingredients and authentic recipes.</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <FaMapMarkerAlt className="text-3xl text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Multiple Locations</h3>
              <p className="text-gray-600">Find great restaurants across different cities and neighborhoods near you.</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <FaStar className="text-3xl text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Best Reviews</h3>
              <p className="text-gray-600">Highly rated restaurants with verified reviews from real customers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Search & Select Section */}
      <section ref={menuRef} className="py-20 px-6 lg:px-16 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Find Your Next <span className="text-red-600">Favorite</span>
            </h2>
            <p className="text-xl text-gray-600">Search by location or restaurant name to discover amazing dining options</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
            <div className="flex flex-col lg:flex-row items-center gap-6 justify-center">
              <div className="relative flex-1 max-w-sm">
                <FaMapMarkerAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-red-500" />
                <select
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 font-medium"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="" className="text-gray-500">Select Location</option>
                  {locations.map((item, index) => (
                    <option key={index} value={item} className="text-gray-700">
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative flex-1 max-w-sm">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search restaurants or cuisines..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all duration-300 font-medium placeholder-gray-500"
                />
              </div>
            </div>
          </div>

          {/* Enhanced Restaurant Listings */}
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Popular Restaurants
            </h3>
            <p className="text-gray-600">Discover the most loved dining spots in your area</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-gray-100"
                onClick={() => router.push(`/explore/${item.name}?id=${item._id}`)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=60"}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Favorite button */}
                  <button
                    className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item._id);
                    }}
                  >
                    <FaHeart 
                      className={`text-lg ${
                        favorites.includes(item._id) 
                          ? 'text-red-500' 
                          : 'text-gray-400 hover:text-red-500'
                      } transition-colors duration-300`}
                    />
                  </button>

                  {/* Rating badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <FaStar className="text-yellow-500 text-sm" />
                    <span className="text-sm font-semibold text-gray-800">4.5</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-xl text-gray-800 group-hover:text-red-600 transition-colors duration-300 mb-3">
                    {item.name}
                  </h3>

                  <div className="space-y-3 text-gray-600 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center">
                        <FaMapMarkerAlt className="text-red-500 text-xs" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800">City:</span>
                        <span className="ml-1">{item.city}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center">
                        <FaMapMarkerAlt className="text-green-500 text-xs" />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-gray-800">Address:</span>
                        <span className="ml-1 block text-xs leading-relaxed">{item.address}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
                        <FaPhoneAlt className="text-blue-500 text-xs" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800">Contact:</span>
                        <span className="ml-1">{item.contactNo}</span>
                      </div>
                    </div>
                  </div>

                  <button className="mt-6 w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-xl transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                    Visit Restaurant
                  </button>
                </div>
              </div>
            ))}
          </div>

          {restaurants.length === 0 && (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaUtensils className="text-4xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">No restaurants found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or location</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 px-6 lg:px-16 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-red-500">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Have questions or suggestions? We'd love to hear from you. Contact our team for any inquiries.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhoneAlt className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-gray-300">+92 300 1234567</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Address</h3>
              <p className="text-gray-300">Lahore, Punjab, Pakistan</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUtensils className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-300">info@desibite.com</p>
            </div>
          </div>

          <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </section>

      <ResFooter />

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