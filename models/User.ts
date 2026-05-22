import {    Schema, model,models,   Document} from "mongoose";

export interface IUser extends Document {
    email?: string;
    role    : "admin" | "seller" | "user";
    username?: string;
    password?: string;  
    verified?: boolean;
    
}

const UserSchema = new Schema<IUser>({
    email: {
        type: String,
        sparse: true,
        trim: true,
    },
    username: {
        type: String,
        trim: true,
    },
    password: {
        type: String,
        trim: true,
        default: "",
    },
    role: {
        type: String,
        trim: true,
        enum: ["admin", "seller", "user"],
        required: true,
    },
    verified: {
        type: Boolean,
        
    },
}, {
    timestamps: true,
});
const User = models?.User ||   model<IUser>("User", UserSchema);

export default User;