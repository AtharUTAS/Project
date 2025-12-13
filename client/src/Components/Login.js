import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, msg, isLogin, status } = useSelector((state) => state.users);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  useEffect(() => {
    if (isLogin) {
      navigate("/menu");
    }
  }, [isLogin, navigate]);

  const loginHandler = (e) => {
    e.preventDefault(); 
    dispatch(login({ email, password }));
  };

  return (
    <div className="login-page d-flex flex-column align-items-center mt-5">
      <h1 className="mb-4">LOGIN PAGE</h1>

      <form
        onSubmit={loginHandler}
        className="form-card p-4 rounded shadow"
        style={{ width: "420px", background: "#fff" }}
      >
        <div className="form-group mb-3">
          <label>Email</label>
          <input aria-label ="useremail"
            type="email"
            className="form-control"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group mb-4">
          <label>Password</label>
          <input aria-label ="password"
            type="password"
            className="form-control"
            placeholder="Write a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {status === "rejected" && msg && (
          <p className="text-danger mb-3">{msg}</p>
        )}

        <button data-testid='e1'
          type="submit"
          className="btn w-100"
          style={{ background: "#A72828", color: "white" }}
        >
          LOGIN
        </button>
      </form>
    </div>
  );
};

export default Login;
