import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Menu = () => {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("All"); 
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_SERVER_URL}/getItems`); 
        setItems(response.data.items);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch items:", err);
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  
  const filteredItems = category === "All"
    ? items
    : items.filter(item => item.type === category);

  return (
    <div className="menu-page container py-5 text-center" style={{ marginTop: "80px" }}>
      <h1 className="mb-2" style={{ fontFamily: 'serif', fontSize: '48px' }}>Our Menu</h1>
      <p className="text-muted mb-4">Pass It On — Someone Needs It</p>

      {/* Category Buttons */}
      <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
        {["All", "furniture", "utensils", "e-appliances", "clothes"].map(cat => (
          <button
            key={cat}
            className={category === cat ? "btn btn-danger rounded-pill px-4" : "btn btn-outline-secondary rounded-pill px-4"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items Section */}
      <div className="row justify-content-center">
        {loading ? (
          <p>Loading items...</p>
        ) : filteredItems.length === 0 ? (
          <p className="text-muted" style={{ fontSize: '18px' }}>(No items available)</p>
        ) : (
          filteredItems.map(item => (
            <div key={item._id} className="col-md-3 mb-4">
              <div className="card h-100 shadow" onClick={() => navigate(`/item/${item._id}`)}>
                {item.image && <img src={item.image} className="card-img-top" alt={item.name} />}
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">{item.description}</p>
                  <p className="card-text">Phone: {item.phone}</p>
                  <p className="card-text">Quantity: {item.quantity}</p>
                  <p className="card-text"><small className="text-muted">Type: {item.type}</small></p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Menu;
