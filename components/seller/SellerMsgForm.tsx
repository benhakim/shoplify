"use client";
import { FormState, sellerMsg } from "@/app/actions/seller";
import Form from "next/form";
import { useActionState } from "react";

export default function SellerMsgForm() {
    const initialState: FormState = {
        errors: {},
    };  
    const [state, formAction, isPending] = useActionState(
        sellerMsg, 
        initialState
    );
    return (
        <Form action={formAction} className="space-y-4 w-full max-w-md mx-auto p-4">
            <div>
                <label className="block text-sm sm:text-base font-medium mb-1"> 
                    Email
                </label>
                <input type="email" name="email" 
                className="w-full px-3 py-2 border text-sm sm:text-base
             rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5cca01]"
              placeholder="Enter your email" required />
              {state.errors?.email && (
                <p className="text-red-500 text-sm">{state.errors.email}</p>
              )}
            </div>  
            <div>
                <label className="block text-sm sm:text-base font-medium mb-1"> 
                    Seller name
                </label>
                <input type="text" name="sellerName" 
                className="w-full px-3 py-2 border text-sm sm:text-base
             rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5cca01]"
              placeholder="Enter your seller name" />
              {state.errors?.sellerName && (
                <p className="text-red-500 text-sm">{state.errors.sellerName}</p>
              )}
            </div>
             <div>
                <label className="block text-sm sm:text-base font-medium mb-1"> 
                    Message
                </label>
                <textarea name="message" 
                rows={4}
                className="w-full px-3 py-2 border text-sm sm:text-base
             rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5cca01] resize-none"
              placeholder="Enter your message" required />
              {state.errors?.message && (
                <p className="text-red-500 text-sm">{state.errors.message}</p>
              )}    
            </div>
            <button type="submit"
            disabled={isPending}
            className={`w-full py-2 rounded-lg text-white
            transition-all  duration-200 ${isPending ? "bg-gray-400 cursor-not-allowed"
                                                : "bg-green-600 hover:bg-green-700"}   `}>
            {isPending ? "Sending..." : "Message Send"}
            </button>
            {state.success && (
                <p className="flex justify-center   text-green-500 font-medium">{state.success}</p>
            )}
            {state.error && (
                <p className="flex justify-center text-red-500 font-medium">{state.error}</p>
            )}
            



            
        </Form>
    )
}