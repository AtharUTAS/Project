import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { user, isLogin } = useSelector((state) => state.users);
  const navigate = useNavigate();

  const [ip, setIp] = useState(null);
  const [country, setCountry] = useState(null);
  const [region, setRegion] = useState(null);

  useEffect(() => {
    if (!isLogin) {
      navigate("/login");
    }
  }, [isLogin, navigate]);

  async function getGeoLocationData() {
    try {
      const response = await axios.get(process.env.REACT_APP_LOCATION_APIKEY);
      setIp(response.data.ip);
      setCountry(response.data.location.country);
      setRegion(response.data.location.region);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getGeoLocationData();
  }, []);

  
  if (!isLogin) return null;

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <div className="text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
            width="120"
            className="rounded-circle mb-3"
          />
        </div>

        <h3 className="text-center mb-2">{user?.name || "User"}</h3>

        <p className="text-center text-muted mb-4">{user?.email}</p>

        <hr />

        <div className="mt-3">
          <h5>Account Information</h5>

          <div className="mt-2">
            <strong>Name:</strong> {user?.name || "Not provided"}
          </div>

          <div className="mt-2">
            <strong>Email:</strong> {user?.email || "Not provided"}
          </div>

          <div>
            <h5>{ip}</h5>
            <h5>{country}</h5>
            <h5>{region}</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
