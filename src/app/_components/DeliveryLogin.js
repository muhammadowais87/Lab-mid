"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeliveryLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("All fields are required.");
      return;
    }

    try {
      // Use existing DeliveryPartners API for login
      const response = await fetch("/api/DeliveryPartners", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, login: true }),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (data.success) {
        // Store full delivery partner object so dashboard can use _id and city
        localStorage.setItem("deliveryPartner", JSON.stringify(data.success));
        router.push("/delivery-dashboard");
      } else {
        setError(data.error || "Invalid username or password.");
      }
    } catch (error) {
      console.error("Error during login:", error);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <section className="bg-black flex justify-center items-center h-[350px] pb-10">
      <div className="bg-[#dfa674] mt-20 rounded-2xl flex flex-col max-w-md p-6 items-center w-full">
        <h2 className="font-bold text-2xl text-[#002D74] text-center">Login</h2>
        <p className="text-sm mt-3 text-[#002D74] text-center">Sign in as a delivery partner.</p>

        {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        <form className="flex flex-col gap-3 mt-3 w-[90%]" onSubmit={handleLogin}>
          <input className="p-2 rounded-lg border w-full text-sm" type="text" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          
          <div className="relative w-full">
            <input className="p-2 rounded-lg border w-full text-sm pr-8" type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <span className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-sm" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>
          
          <button className="bg-[#002D74] text-white py-2 rounded-lg hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium text-sm w-full" type="submit">Login</button>
        </form>


      </div>
    </section>
  );
}
