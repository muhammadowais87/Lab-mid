"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeliverySignUp() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !city || !address || !contactNo || !username || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("/api/DeliveryPartners", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, city, address, contactNo, username, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("deliveryPartner", JSON.stringify(data.success));
        router.push("/delivery-dashboard");
      } else {
        setError(data.error || "Sign-up failed. Please try again.");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <section className="bg-black flex justify-center items-center h-[500px] pb-10">
      <div className="bg-[#dfa674] rounded-2xl flex flex-col max-w-md p-6 items-center w-full">
        <h2 className="font-bold text-2xl text-[#002D74] text-center">Sign Up</h2>
        <p className="text-sm mt-3 text-[#002D74] text-center">Join as a delivery partner today.</p>

        {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        <form className="flex flex-col gap-3 mt-3 w-[90%]" onSubmit={handleSignUp}>
          <input className="p-2 rounded-lg border w-full text-sm" type="text" name="name" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" name="city" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" name="address" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="tel" name="contactNo" placeholder="Contact No" value={contactNo} onChange={(e) => setContactNo(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          
          <div className="relative w-full">
            <input className="p-2 rounded-lg border w-full text-sm pr-8" type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <span className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-sm" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          <input className="p-2 rounded-lg border w-full text-sm" type="password" name="confirmPassword" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          
          <button className="bg-[#002D74] text-white py-2 rounded-lg hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium text-sm w-full" type="submit">Sign Up</button>
        </form>

       
      </div>
    </section>
  );
}
