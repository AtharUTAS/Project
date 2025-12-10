import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Register from "./Components/Register";
import Login from "./Components/Login";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row } from "reactstrap"; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menu from "./Components/Menu";
import AddItem from "./Components/AddItem";
import SelectedItem from "./Components/SelectedItem";
import EditItem from "./Components/EditItem";
import ProtectedRoute from "./Components/ProtectedRoute";
import Profile from "./Components/Profile";

const App = () => {
  return (
    <Container fluid>
      <Router>
        <Row>
              <Header />
        </Row>
        <Row className="main">
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/addItem" element={<ProtectedRoute><AddItem /></ProtectedRoute>} />
            <Route path="/item/:id" element={<SelectedItem />} />
            <Route path="/edit-item/:id" element={<ProtectedRoute><EditItem /></ProtectedRoute>} />
            <Route path="/select" element={<SelectedItem />} />
            <Route path="/profile" element={<Profile />} />


            

          </Routes>
        </Row>
        <Row>
          <Footer />
        </Row>
      </Router>
    </Container>
  );
};

export default App;
