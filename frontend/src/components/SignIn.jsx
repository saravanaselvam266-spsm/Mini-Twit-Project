import React, { useState } from "react";
import Logo from "../assets/twitter_image.png";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const SignIn = () => {
  // const handleSubmit = (e) => {
  //   e.preventDefault()
  //   const formdata = Object.fromEntries(new FormData(e.target))
  //   console.log(formdata);
  // }

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleChange(e, setFunction) {
    setFunction(e.target.value);
  }

  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleClick = async (ev) => {
    ev.preventDefault();
    
    if (username && password) {
      const result = await login(username, password);
      if (result.success) {
        navigate("/");
      } else {
        alert(result.message);
      }
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <div className="flex flex-col h-[100vh] justify-center items-center ">
      <form onSubmit={() => {}} className="p-[30px] h-[500px] shadow-2xl">
        <h1 className="flex justify-center items-center text-[30px] font-bold text-[#7c07c0]">
          <img src={Logo} className="w-10 h-10 rounded-[50%]" />
          &nbsp;Mini Twit
        </h1>
        <h2 className="flex justify-center items-center text-[20px] font-bold">
          <strong>Welcome back</strong>
        </h2>
        <p className="flex justify-center items-center mb-[20px]">
          Enter your credentials to access your feed
        </p>
        <label htmlFor="email">Email address</label>
        <br />
        <input
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          type="text"
          name="email"
          placeholder="name@example.com"
          id="email"
          onChange={(e) => handleChange(e, setUsername)}
        />
        <br />
        <label htmlFor="password">Password </label>
        <br />
        <input
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          type="password"
          name="password"
          placeholder="Enter your password"
          id="password"
          onChange={(e) => handleChange(e, setPassword)}
        />
        <p>Forget Password ?</p>
        <button
          className="border w-[350px] h-[44px] p-[7px] rounded-[5px] mt-[40px] bg-[#7c07c0] text-[#FFFFFFFF]"
          type="submit"
          onClick={handleClick}
        >
          Sign In
        </button>
        <p className="flex justify-center items-center m-[10px]">
          Don't have an account ?&nbsp;
          <strong>
            <Link to={"/signup"}>Sign Up</Link>
          </strong>
        </p>
      </form>
    </div>
  );
};

export default SignIn;
