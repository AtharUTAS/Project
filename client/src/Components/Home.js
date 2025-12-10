import { Link } from "react-router-dom";

const Home = () => {
  return (
    
    <div className="hero">
      <h1>Welcome <br/> To Zero Price</h1>
      <div className="buttons">
        <Link to="/Register" className="btn-main">Register</Link>
        <Link to="/menu" className="btn-outline">Menu</Link>

      </div>
    </div>
  );
};

export default Home;
