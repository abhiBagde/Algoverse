import React from "react";
import { Form, Link, Navigate, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useState, useContext } from "react";
import axios from "axios";
import AuthContext from "../context/AuthContext";

const SignIn = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { loadUser } = useContext(AuthContext);
  const apiUrl = import.meta.env.VITE_API_URL;

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await axios.post(`${apiUrl}/user/signin/`, {
        email: email,
        password: password,
      });
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("access", response.data.access);

      await loadUser();

      navigate("/");
      window.location.reload();
    } catch (error) {
      const data = error.response?.data;

      if (data?.error) {
        setError(data.error);
      } else if (data) {
        setError(Object.values(data));
      } else {
        setError("Something went wrong.");
      }
    }
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center ">
      <Form
        onSubmit={handleSubmit}
        className=" bg-white p-8 rounded-xl w-full flex flex-col max-w-md  shadow-lg text-center "
      >
        <h2 className="text-3xl font-md mb-6">Sign In</h2>
        <div className="flex flex-col gap-4">
          <input
            className="w-full border p-2 rounded "
            placeholder="Email"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full border p-2 rounded"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="flex flex-col gap-2">
            <p className="text-red-400 text-md">{error}</p>
            <button
              type="submit"
              className="w-full bg-black text-white rounded py-2"
            >
              Sign In
            </button>
          </div>
          <p>
            no account yet?,{" "}
            <Link to={"/auth/register"} className="text-blue-400">
              register
            </Link>
            {"  "}
            here
          </p>
        </div>
      </Form>
    </div>
  );
};

export default SignIn;
