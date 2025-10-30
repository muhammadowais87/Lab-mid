"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function UserSignUp() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectToOrder = searchParams.get("order") === "true";

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !city || !address || !mobile || !email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, city, address, mobile, email, password }),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (data.success) {
        const result = data.success;
        if (result.password) {
          delete result.password;
        }
        localStorage.setItem("user", JSON.stringify(result));

        if (redirectToOrder) {
          router.push("/order");
        } else {
          router.push("/");
        }
      } else {
        setError(data.error || "Sign-up failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during sign-up:", error);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <section className="bg-black flex justify-center items-center min-h-screen pb-10">
      <div className="bg-[#dfa674] rounded-2xl flex flex-col max-w-md p-6 items-center w-full">
        <h2 className="font-bold text-2xl text-[#002D74] text-center">User Sign Up</h2>
        <p className="text-sm mt-3 text-[#002D74] text-center">Create an account to get started.</p>

        {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        <form className="flex flex-col gap-3 mt-3 w-[90%]" onSubmit={handleSignUp}>
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="tel" placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          <input className="p-2 rounded-lg border w-full text-sm" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          
          <div className="relative w-full">
            <input className="p-2 rounded-lg border w-full text-sm pr-8" type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <span className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-sm" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          <input className="p-2 rounded-lg border w-full text-sm" type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          
          <button className="bg-[#002D74] text-white py-2 rounded-lg hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium text-sm w-full" type="submit">
            Sign Up
          </button>
        </form>

      </div>
    </section>
  );
}
