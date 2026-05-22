"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Logout({ path }: { path: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const handleLogout = async () => {
        setLoading(true);
        try {
            await signOut({
                redirect: true,
                callbackUrl: path,
            });
        } catch (error) {
            console.log(error);
    } finally {
        setLoading(false);
    }
    };
    return (
        <button onClick={handleLogout} 
        disabled={loading}
            className={` flex items-center gap-2 px-5
            py-2 text-sm font-medium text-white
            rounded-lg bg-red-700 hover:bg-red-900 
            ${loading ? "opacity-60 cursor-not-allowed" : ""}`}>
                <LogOut size={15} />    
            {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent 
                rounded-full animate-spin"></div>
            ) : (
                "Logout"
            )}
        </button>
    );
}
