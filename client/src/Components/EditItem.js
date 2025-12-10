import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState("");

  // Fetch item data
  useEffect(() => {
    axios
      .get(`http://localhost:5000/items/${id}`)
      .then((res) => {
        setItem(res.data);
        setImage(res.data.image);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const updatedItem = {
      name: item.name,
      description: item.description,
      phone: item.phone,
      quantity: item.quantity,
      type: item.type,
      image: image,
    };

    try {
      await axios.put(`http://localhost:5000/items/${id}`, updatedItem);
      alert("Item updated successfully!");
      navigate(-1); // back to home
    } catch (error) {
      console.log(error);
      alert("Error updating item");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/items/${id}`);
      alert("Item deleted successfully!");
       navigate("/menu");
    } catch (error) {
      console.log(error);
      alert("Error deleting item");
    }
  };

  if (loading) return <h2 className="text-center">Loading...</h2>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Edit Item</h2>

      <form onSubmit={handleUpdate} className="p-4 border rounded shadow-sm">
        
        {/* Image */}
        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input
            type="text"
            className="form-control"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        {image && (
          <img src={image} alt="Preview" className="img-fluid mb-3 rounded" style={{ maxHeight: "250px" }} />
        )}

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={item.name}
            onChange={(e) => setItem({ ...item, name: e.target.value })}
            required
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={item.description}
            onChange={(e) => setItem({ ...item, description: e.target.value })}
          ></textarea>
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="text"
            className="form-control"
            value={item.phone}
            onChange={(e) => setItem({ ...item, phone: e.target.value })}
            required
          />
        </div>

        {/* Quantity */}
        <div className="mb-3">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            className="form-control"
            value={item.quantity}
            onChange={(e) => setItem({ ...item, quantity: e.target.value })}
            required
          />
        </div>

        {/* Type */}
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select
            className="form-control"
            value={item.type}
            onChange={(e) => setItem({ ...item, type: e.target.value })}
          >
            <option value="furniture">Furniture</option>
            <option value="electronics">Electronics</option>
            <option value="appliances">Appliances</option>
            <option value="clothes">clothes</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-3">
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>

          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete Item
          </button>

          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditItem;
