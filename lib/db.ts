import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;


if( !MONGODB_URI){
    throw new Error("Please provide a valid MONGODB_URI in the environment variables");
}

let cached = (global as any).mongoose;

if(!cached){
    cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectDB() {
    if(mongoose.connection.readyState === 1) return ;
    if(cached.conn) return cached.conn;

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URI, {
          dbName: "shoply",
          bufferCommands: false,
          
        }).then((mongoose) => {
            console.log("MongoDB connected");
            return mongoose;
        }).catch((error) => {
            console.log("MongoDB connection failed", error);
        }); 
    }
    cached.conn = await cached.promise;
    return cached.conn;
};
