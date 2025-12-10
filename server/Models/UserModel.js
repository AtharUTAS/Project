import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    profilePic: { type: String, default: "user.png" }
  },
  { timestamps: true } 
);

const UserModel = mongoose.model("User", UserSchema); 
export default UserModel;
