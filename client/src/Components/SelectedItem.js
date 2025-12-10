import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

const SelectedItem = () => {
  const { user } = useSelector((state) => state.users);
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_SERVER_URL}/items/${id}`);
        setItem(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchItem();
  }, [id]);

  if (!item) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="selected-item container py-5" style={{ marginTop: "80px" }}>
      <h1
        className="text-center mb-5"
        style={{ fontFamily: "serif", fontSize: "48px" }}
      >
        SELECTED ITEM
      </h1>

      <div className="d-flex justify-content-center">
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "250px",
            borderRadius: "12px",
            marginRight: "40px",
          }}
        />

        <div
          className="p-4"
          style={{
            width: "450px",
            background: "#fff",
            borderRadius: "20px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <p>
            <strong>Name:</strong> {item.name}
          </p>
          <p>
            <strong>Type:</strong> {item.type}
          </p>
          <p>
            <strong>Description:</strong> {item.description}
          </p>
          <p>
            <strong>Phone:</strong> {item.phone}
          </p>
          <p>
            <strong>Quantity:</strong> {item.quantity}
          </p>

          {/* ✔ يظهر فقط لصاحب المنتج */}
          {user && user._id === item.userId && (
            <button
              className="btn btn-warning mt-3 me-3"
              onClick={() => navigate(`/edit-item/${item._id}`)}
            >
              Edit Item
            </button>
          )}

          <button
            className="btn btn-danger mt-3"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectedItem;
