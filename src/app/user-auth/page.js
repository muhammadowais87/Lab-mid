"use client";
export const dynamic = "force-dynamic";
import { useState } from "react";
import UserSignUp from "../_components/UserSignUp";
import UserLogin from "../_components/UserLogin";

export default function UserAuth(props) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="bg-[#1c1c24] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-[800px] bg-[#13131a] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Left Section */}
        <div className="w-full md:w-1/2 relative">
          <div className="relative h-[550px]">
            <img 
              src="https://i.insider.com/5c5200a252414727b959e513?width=700"
              alt="User Authentication"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-xl md:text-2xl font-semibold">Welcome Back</h2>
              <div className="flex gap-2 mt-4">
                <div className="w-3 h-1 bg-white/30 rounded"></div>
                <div className="w-3 h-1 bg-white/30 rounded"></div>
                <div className="w-3 h-1 bg-white rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 p-5 md:p-8">
          <div className="max-w-sm mx-auto">
            {isLogin ? <UserLogin redirect={props.searchParams} /> : <UserSignUp redirect={props.searchParams} />}

            <div className="text-xs flex justify-between items-center w-full">
              <p className="text-gray-400">{isLogin ? "Don't have an account?" : "Already have an account?"}</p>
              <button 
                onClick={() => setIsLogin(!isLogin)}  
                className="hover:border text-white bg-[#002D74] hover:border-gray-400 rounded-lg py-1 px-3 hover:scale-110 hover:bg-[#002c7424] font-semibold duration-300"
              >
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
