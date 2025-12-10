import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import UserModel from "./Models/UserModel.js";
import ItemModel from "./Models/ItemModel.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
           
const constr = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@postitcluster.zn0eeva.mongodb.net/${process.env.BD_NAME}?appName=PostITCluster`;
mongoose.connect(constr)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ================== Register ==================
// ================== Register ==================
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashPwd = await bcrypt.hash(password, 10);

    const user = new UserModel({
      name,
      email,
      password: hashPwd
    });

    await user.save();

    res.status(201).send({
      user,
      msg: "Registered successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Registration failed" });
  }
});


// ================== Login ==================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(401).send({ msg: "Invalid email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send({ msg: "Password is incorrect" });

    res.status(200).send({ user, msg: "Login successful" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Login failed" });
  }
});

// ================== Add Item ==================
app.post("/addItem", async (req, res) => {
  try {
    const { image, name, description, phone, quantity, type, userId } = req.body;

    if (!name || !phone || !userId)
      return res.status(400).send({ msg: "Name, phone & userId are required" });

    const newItem = await ItemModel.create({
      image,
      name,
      description,
      phone,
      quantity,
      type,
      userId, 
    });

    res.status(201).send({ msg: "Item added successfully", item: newItem });
  } catch (err) {
    console.log(err);
    res.status(500).send({ msg: "Failed to add item" });
  }
});

// ================== Get Items ==================
app.get("/getItems", async (req, res) => {
  try {
    const items = await ItemModel.find().sort({ createdAt: -1 });
    res.status(200).send({ items });
  } catch (err) {
    console.log(err);
    res.status(500).send({ msg: "Failed to fetch items" });
  }
});

// ================== Get Item by ID ==================
app.get("/items/:id", async (req, res) => {
  try {
    const item = await ItemModel.findById(req.params.id);
    res.send(item);
  } catch (err) {
    res.status(500).send({ msg: "Error fetching item" });
  }
});

// ================== Update Item ==================
app.put("/items/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const updatedItem = await ItemModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updatedItem);
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: "Error updating item" });
  }
});

// ================== Delete Item ==================
app.delete("/items/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedItem = await ItemModel.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ msg: "Item not found" });
    }

    res.status(200).json({ msg: "Item deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ msg: "Error deleting item" });
  }
});


app.listen(5000, () => console.log("Server running on port 5000"));
