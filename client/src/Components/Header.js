import { Navbar, Nav, NavItem } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../Features/UserSlice";
import { useDispatch, useSelector } from "react-redux";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLogin } = useSelector(state => state.users);

  const handleLogout = async () => {
    dispatch(logout());
    await new Promise(r => setTimeout(r, 100));
    navigate("/login");
  };

  return (
    <Navbar className="header d-flex align-items-center px-4">
      <div className="d-flex align-items-center">
        <h3 className="m-0">Zero Price</h3>
      </div>

      <Nav className="d-flex align-items-center justify-content-center flex-grow-1">
        <NavItem className="mx-4"><Link to="/">Home</Link></NavItem>
        <NavItem className="mx-4"><Link to="/menu">Menu</Link></NavItem>
        {isLogin && <NavItem className="mx-4"><Link to="/addItem">Add</Link></NavItem>}
        {!isLogin && <NavItem className="mx-4"><Link to="/login">Login</Link></NavItem>}
        {isLogin && <NavItem className="mx-4"><Link onClick={handleLogout}>Logout</Link></NavItem>}
        {isLogin && <NavItem className="mx-4"><Link to="/profile">Profile</Link></NavItem>}

      </Nav>
    </Navbar>
  );
};

export default Header;
