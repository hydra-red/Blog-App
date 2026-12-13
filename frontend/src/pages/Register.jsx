import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axiosInstance from "../lib/axiosInstance.js";

const Register = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    setUserData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }

  async function registerUser(e) {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/users/register", userData);
      const user = await response.data;
      console.log(user);
      if (!user) {
        setError("Error Registering user. Please try again");
      } else {
        navigate("/login");
      }
    } catch (error) {
      console.log(error.response);
      setError(error.response.data.message);
    }
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-6 sm:py-10 sm:min-h-full">
      <div className="overflow-hidden rounded-2xl bg-base-100 shadow-sm p-5">
        <h1 className="text-2xl font-bold">Sign up</h1>
        <form
          className="fieldset bg-base-200 border-base-300 rounded-box border mt-5 p-4"
          onSubmit={registerUser}
        >
          {error && (
            <p className="bg-error rounded-md py-1 px-2 font-semibold">
              {error}
            </p>
          )}
          <label className="label" htmlFor="name">
            Full Name
          </label>
          <input
            type="text"
            className="input w-full focus:outline-0"
            placeholder="Full Name"
            name="name"
            value={userData.name}
            onChange={handleChange}
          />

          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            className="input w-full focus:outline-0"
            placeholder="Email"
            name="email"
            value={userData.email}
            onChange={handleChange}
          />

          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            className="input w-full focus:outline-0"
            placeholder="Password"
            name="password"
            value={userData.password}
            onChange={handleChange}
          />

          <label className="label" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <input
            type="password"
            className="input w-full focus:outline-0"
            placeholder="Confirm Password"
            name="confirmPassword"
            value={userData.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit" className="btn btn-neutral mt-4 mx-auto">
            Register
          </button>
          <p className="text-center">
            Already a user?{" "}
            <Link to={"/login"} className="text-blue-500 link">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
