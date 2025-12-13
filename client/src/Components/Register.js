import { useState } from "react";
import { Link } from "react-router-dom";
import { userSchemaValidation } from "../Validations/UserValidations";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const {user,status,msg,isLogin} = useSelector(state => state.users)

  //Create the state variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  //For form validation using react-hook-form
  const {
    register,
    handleSubmit, // Submit the form when this is called
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation), //Associate your Yup validation schema using the resolver
  });

  const dispatch = useDispatch(); //every time we want to call an action, make an action happen
  const navigate = useNavigate(); //declares a constant variable named navigate and assigns it the value returned by the useNavigate() hook

  // Handle form submission
  const onSubmit = (data) => {
      const userData = {name,email,password}
      dispatch(registerUser(userData))
      navigate("/menu")
  };


  return (
    <div className="register-page container d-flex flex-column align-items-center py-5">
      <h1 className="register-title mb-4">REGISTER</h1>
      <form className="register-card p-4 rounded shadow" onSubmit={handleSubmit(onSubmit)} >
        <div className="row mb-3">
          <div className="col">
            <label>Name</label>
            <input aria-label ="username" type="text" className="form-control" placeholder="Enter your name"  {...register("name", {
                    onChange: (e) => setName(e.target.value),
                  })} />
                  <p className="error">{errors.name?.message}</p>
          </div>
          <div className="col">
            <label>Email</label>
            <input aria-label ="useremail" type="email" className="form-control" placeholder="Enter email address" {...register("email", {
                    onChange: (e) => setEmail(e.target.value),
                  })} />
                  <p className="error">{errors.email?.message}</p>
          </div>
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input aria-label ="password" type="password" className="form-control" placeholder="Write a password" {...register("password", {
                    onChange: (e) => setPassword(e.target.value),
                  })} />
                  <p className="error">{errors.password?.message}</p>
        </div>

        <div className="mb-4">
          <label>Confirm Password</label>
          <input aria-label ="register" type="password" className="form-control" placeholder="Confirm password"{...register("confirmPassword", {
                    onChange: (e) => setConfirmPassword(e.target.value),
                  })} />
                  <p className="error">{errors.confirmPassword?.message}</p>
        </div>

        <button className="btn btn-danger w-100">REGISTER</button>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;