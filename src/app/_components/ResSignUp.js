"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ResHeader from "./ResHeader";

export default function ResSignUp() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
  
    if (!name || !city || !address || !contactNo || !username || !email || !password || !confirmPassword || !image) {
      setError("All fields are required.");
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
  
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("city", city);
      formData.append("address", address);
      formData.append("contactNo", contactNo);
      formData.append("username", username);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("image", image); // Append image file
  
      let response = await fetch("/api/userss", {
        method: "POST",
        body: formData,
      });
  
      response = await response.json();
  
      if (response.success) {
        localStorage.setItem("restaurantUser", JSON.stringify(response.success));
        router.push("/restaurant/dashboard");
      } else {
        setError(response.message || "Sign-up failed. Please try again.");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    }
  };
  
  return (
    <section className="bg-black flex justify-center items-center min-h-screen pb-10">
      <div className="bg-[#dfa674] rounded-2xl flex flex-col max-w-md p-6 items-center w-full">
        <h2 className="font-bold text-2xl text-[#002D74] text-center">Restaurant Sign Up</h2>
        <p className="text-sm mt-3 text-[#002D74] text-center">Join our platform and grow your restaurant business.</p>
       
        {error && <p className="text-red-500 text-center mt-2">{error}</p>}
        
        <form className="flex flex-col gap-3 mt-3 w-[90%]" onSubmit={handleSignUp} encType="multipart/form-data">
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="tel" placeholder="Contact No" value={contactNo} onChange={(e) => setContactNo(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          
          <div className="relative w-full">
            <input className="p-2 rounded-lg border w-full text-sm pr-8" type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <span className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-sm" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>
          <input className="p-2 rounded-lg border w-full text-sm" type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

          {/* Image Upload Field */}
          <label className="text-sm text-[#002D74]">Upload Restaurant Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="p-2 rounded-lg border w-full text-sm" />

          {/* Preview Selected Image */}
          {preview && <img src={preview} alt="Preview" className="mt-2 w-full rounded-lg" />}

          <button className="bg-[#002D74] text-white py-2 rounded-lg hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium text-sm w-full" type="submit">Sign Up</button>
        </form>
      </div>
    </section>
  );
}
