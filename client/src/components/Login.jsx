// src/components/Login.jsx
import React from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { setShowLogin, axios, setToken } = useAppContext(); // ❌ bỏ navigate ở đây
  const [state, setState] = React.useState("login"); // login/register
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const navigate = useNavigate(); // ✅ chỉ dùng hook này

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      const { data } = await axios.post(`/api/user/${state}`, {
        name,
        email,
        password,
      });

      if (data.success) {
        setToken(data.token);
        localStorage.setItem("token", data.token);
        setShowLogin(false);
        toast.success(data.message);

        navigate("/"); // ✅ điều hướng về Home
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(error.message);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={() => setShowLogin(false)}
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 p-8 py-12 w-80 sm:w-[352px] text-gray-600 rounded-lg shadow-xl border border-gray-200 bg-white"
      >
        <p className="mb-4 text-2xl font-medium text-center">
          <span className="text-primary">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p>Name</p>
            <input
              type="text"
              required
              placeholder="Type here"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 mt-1 border border-gray-200 rounded outline-primary"
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            type="email"
            required
            placeholder="Type here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 mt-1 border border-gray-200 rounded outline-primary"
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            type="password"
            required
            placeholder="Type here"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mt-1 border border-gray-200 rounded outline-primary"
          />
        </div>

        <p className="text-sm text-center">
          {state === "register" ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("login")}
                className="cursor-pointer text-primary"
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Create an account?{" "}
              <span
                onClick={() => setState("register")}
                className="cursor-pointer text-primary"
              >
                Click here
              </span>
            </>
          )}
        </p>

        <button className="w-full py-2 text-white transition-all rounded-md bg-primary hover:bg-blue-800">
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
