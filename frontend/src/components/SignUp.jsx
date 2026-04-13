import React from "react";
import Logo from "../assets/twitter_image.png";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppContext } from "../context/AppContext";

const SignUp = () => {
  const navigate = useNavigate();
  const { signup } = useAppContext();

  const formik = useFormik({
    initialValues: {
      fullname: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({
      fullname: Yup.string()
        .min(3, "Too short")
        .required("Full name is required"),

      username: Yup.string()
        .min(3, "Username too short")
        .required("Username is required"),

      email: Yup.string().email("Invalid email").required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm your password"),
    }),
    onSubmit: async (values) => {
      const result = await signup({
        name: values.fullname,
        handle: values.username,
        email: values.email,
        password: values.password
      });

      if (result.success) {
        navigate("/");
      } else {
        alert(result.message);
      }
    },
  });

  return (
    <div className="flex flex-col h-[100vh] justify-center items-center">
      <form
        onSubmit={formik.handleSubmit}
        className="p-[30px] h-fit shadow-2xl"
      >
        <h1 className="flex justify-center items-center text-[30px] font-bold text-[#7c07c0]">
          <img src={Logo} className="w-10 h-10 rounded-[50%]" />
          &nbsp;Mini Twit
        </h1>
        <h2 className="flex justify-center items-center text-[20px] font-bold">
          <strong>Create your account</strong>
        </h2>
        <p className="flex justify-center items-center mb-[20px]">
          join the community and start sharing.
        </p>
        <label htmlFor="name">Full Name</label>
        <br />
        <input
          name="fullname"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.fullname}
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          type="text"
          placeholder="Enter your full name "
        />
        <br />
        {formik.touched.fullname && formik.errors.fullname && (
          <p className="text-red-500 text-sm">{formik.errors.fullname}</p>
        )}
        <label htmlFor="username">Username</label>
        <br />
        <input
          name="username"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.username}
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          type="username"
          placeholder="Choose a unique username"
        />
        <br />
        {formik.touched.username && formik.errors.username && (
          <p className="text-red-500 text-sm">{formik.errors.username}</p>
        )}
        <label htmlFor="email">Email Address</label>
        <br />
        <input
          type="email"
          name="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          placeholder="name@example.com"
        />
        <br />
        {formik.touched.email && formik.errors.email && (
          <p className="text-red-500 text-sm">{formik.errors.email}</p>
        )}
        <label htmlFor="password">Password</label>
        <br />
        <input
          type="password"
          name="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          placeholder="Create a strong Password"
        />
        <br />
        {formik.touched.password && formik.errors.password && (
          <p className="text-red-500 text-sm">{formik.errors.password}</p>
        )}

        <label htmlFor="password">Confirm Password</label>
        <br />
        <input
          name="confirmPassword"
          type="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirmPassword}
          className="border p-[8px] w-[350px] rounded-[5px] mb-[10px] mt-1.5"
          placeholder="Create a strong Password"
        />
        <br />
        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <p className="text-red-500 text-sm">
            {formik.errors.confirmPassword}
          </p>
        )}
        <button
          className="border w-[350px] h-[44px] p-[7px] rounded-[5px] mt-[40px] bg-[#7c07c0] text-[#FFFFFFFF]"
          type="submit"
        >
          Sign Up
        </button>
        <br />
        <p className="flex justify-center items-center m-[10px] ">
          Already have an account?&nbsp;
          <strong>
            <Link to={"/signin"}>Sign In</Link>
          </strong>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
