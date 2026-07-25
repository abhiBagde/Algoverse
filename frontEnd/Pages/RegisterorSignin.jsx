import React, { useContext } from "react";
import { Form, Link, Navigate, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import axios from "axios";
import { useGoogleLogin } from "@react-oauth/google";
import AuthContext from "../context/AuthContext";

const RegisterorSignin = () => {
  const navigate = useNavigate();
  const { loadUser } = useContext(AuthContext);
  const apiUrl = import.meta.env.VITE_API_URL;
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await axios.post(`${apiUrl}/user/register/`, {
        username: userName,
        password: password,
        email: email,
      });

      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("access", response.data.access);
      await loadUser();
      navigate("/auth/profileavatar");
    } catch (error) {
      setError(
        Object.values(error.response?.data)[0] || "Something went wrong.",
      );
      console.error("Form Failed", error.response?.data?.error);
    }
  }
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const response = await axios.post(`${apiUrl}/user/google-login/`, {
        access_token: tokenResponse.access_token,
      });
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("access", response.data.access);
      navigate("/auth/profileavatar");
    },
  });
  return (
    <div className="min-h-screen flex flex-col items-center justify-center ">
      <Form
        onSubmit={handleSubmit}
        className=" bg-white p-8 rounded-xl w-full flex flex-col max-w-md  shadow-lg text-center "
      >
        <h2 className="text-3xl font-md mb-6">Register</h2>
        <div className="flex flex-col gap-4">
          <input
            className="w-full border p-2 rounded "
            placeholder="Username"
            type="text"
            onChange={(e) => setUserName(e.target.value)}
            required
          />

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
          <p className="text-red-400 text-md">{error}</p>
          <div className="flex flex-col gap-2">
            <button
              type="submit"
              className="w-full bg-black text-white rounded py-2"
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => login()}
              className="w-full bg-black mb-2 text-white rounded py-2"
            >
              Sign in with Google <FontAwesomeIcon icon={faGoogle} />
            </button>
          </div>
          <p>
            Already have an account,{" "}
            <Link to={"/auth/signin"} className="text-blue-400">
              sign in
            </Link>
            {"  "}
            instead
          </p>
        </div>
      </Form>
    </div>
  );
};

export default RegisterorSignin;
