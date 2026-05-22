"use client";

import Link from "next/link";
import { useState } from "react";

export default function SellerLogin() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    
    return (
        <form className="space-y-4 w-full">
         <div className="mb-3">
            <label htmlFor="identifier" className="block text-sm sm:text-base font-medium mb-1"
            >
                Email or Seller name
            </label>
            <input type="text" name="email" value={identifier} 
            onChange={(e) => setIdentifier(e.target.value)} 
            className="w-full px-3 py-2 border text-sm sm:text-base
             rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5e3e89]"   
             placeholder="Enter your email or seller name" required />
         </div>   
         <div className="mb-3">
            <label htmlFor="password" className="block text-sm sm:text-base font-medium mb-1"
            >
                Password
            </label>
            <input type="password" name="password" value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            className="w-full px-3 py-2 border text-sm sm:text-base
             rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5e3e89]"
             placeholder="Enter your password" required />
         </div>
         <button type="submit" className={`w-full flex justify-center items-center gap-2 py-2 
       bg-[#5e3e89] rounded-lg text-white sm:py-3 text-sm sm:text-base font-medium transition
          ${loading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#392655]"}`}
          disabled={loading}>
            {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent
             rounded-full animate-spin"></div>
            ) :  (
                "Login"
            )}
         </button>
         <div className="flex justify-center">
            {message && (
                <p className={`text-sm ${
                    message.includes("X") ? "text-red-600" : "text-green-600"
                }`}>
                    {message}</p>
            )}

         </div>
         <div className="text-center">
            <Link href="/seller/forget-password" className="text-sm
            sm:text-base text-[#5e3e89] hover:underline
            hover:text-[#392655] transition">
                Forget Password
            </Link>
         </div>
        </form>
    )
}