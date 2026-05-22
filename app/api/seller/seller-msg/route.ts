import { connectDB } from "@/lib/db";
import SellerMsg from "@/models/SellerMsg";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        await connectDB();
        const { email, sellerName, message } = await req.json();
        if (!email || !sellerName || !message) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }
        const normalizedEmail = email.toLowerCase();
        const existingMsg = await SellerMsg.findOne({
            email: normalizedEmail,
        });
        if (existingMsg) {
            return NextResponse.json({ error: "Message already exists" }, { status: 400 });
        }
        const existingUser = await User.findOne({
            email: normalizedEmail,
            role: "seller", 
        });
        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }   
        const sellerMsg = new SellerMsg({
            email: normalizedEmail,
            sellerName,
            message,
        });
        await sellerMsg.save();
        return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
    }    catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }   
}