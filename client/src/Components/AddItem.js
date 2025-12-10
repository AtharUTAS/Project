import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import {useNavigate} from "react-router-dom"

const AddItem = () => {
  const { user } = useSelector((state) => state.users);
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [type, setType] = useState("furniture");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone) {
      setMsg("Name and phone are required");
      return;
    }

    try {
      const newItem = { 
        image, 
        name, 
        description, 
        phone, 
        quantity, 
        type, 
        userId: user._id 
      };

      const response = await axios.post("http://localhost:5000/addItem", newItem);
      setMsg(response.data.msg || "Item added successfully!");
      navigate(-1);

      // Reset form
      setImage("");
      setName("");
      setDescription("");
      setPhone("");
      setQuantity("1");
      setType("furniture");
      
    } catch (error) {
      setMsg(error.response?.data?.msg || "Failed to add item");
    }
  };

  return (
    <div className="add-item-page">
      <h1 className="add-item-title">Add An Item</h1>

      {msg && <p className="text-success">{msg}</p>}

      <form className="add-item-card" onSubmit={handleSubmit}>
        <div className="add-item-grid">
          <div>
            <label>Image</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />
          </div>

          <div>
            <label>Name</label>
            <input type="text" placeholder="Enter item name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div>
            <label>Small description</label>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div>
            <label>Phone to contact</label>
            <input type="text" placeholder="x-xxx-xxx-xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div>
            <label>Quantity</label>
            <select value={quantity} onChange={(e) => setQuantity(e.target.value)}>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
              <option>6</option>
              <option>7</option>
              <option>8</option>
              <option>9</option>
              <option>10</option>
            </select>
          </div>

          <div>
            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>furniture</option>
              <option>utensils</option>
              <option>e-appliances</option>
              <option>clothes</option>
            </select>
          </div>
        </div>

        <button type="submit" className="add-item-btn">
          Add An Item
        </button>
      </form>
    </div>
  );
};

export default AddItem;
