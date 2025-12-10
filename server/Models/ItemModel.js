import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  image: { type: String, default: "" },
  name: { type: String, required: true },
  description: { type: String, default: "" },
  phone: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  type: { type: String, default: "furniture" },
  userId: { type: String, required: true },
}, { timestamps: true });

const ItemModel = mongoose.model("items", ItemSchema);
export default ItemModel;
