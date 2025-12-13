import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Menu = () => {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("All"); 
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useSelector(state => state.users);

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

  // فلترة العناصر حسب الفئة أو حسب المستخدم
  const filteredItems = category === "All"
    ? items
    : category === "my Item"
      ? items.filter(item => user && item.userId === user._id)
      : items.filter(item => item.type === category);

  return (
    <div className="menu-page container py-5 text-center" style={{ marginTop: "80px" }}>
      <h1 className="mb-2" style={{ fontFamily: 'serif', fontSize: '48px' }}>Our Menu</h1>
      <p className="text-muted mb-4">Pass It On — Someone Needs It</p>

      {/* Category Buttons */}
      <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
        {["All", "furniture", "utensils", "e-appliances", "clothes", "my Item"].map(cat => (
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
