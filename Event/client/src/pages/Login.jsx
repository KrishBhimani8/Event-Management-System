import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Textbox from "../components/Textbox";
import Button from "../components/Button";
import MenuBar from "../components/MenuBar";
import vplogo from "../assets/images/vplogo.jpeg";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      navigate("/dashboard");
    }
  }, [navigate]);

const submitHandler = async (data) => {
  const { email, password,role } = data;

  if (email && password) {
    const dummyUser = {
      email,
      role, 
    };
    localStorage.setItem("userInfo", JSON.stringify(dummyUser));
    localStorage.setItem("token", email);
    localStorage.setItem("loggedIn", "true");

    
    if (role === "Student") {
      alert("Login successful");
      navigate("/dashboard");
  } else { 
    alert("Only Students are allowed to access the dashboard");
  }
}
};


return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between p-10 gap-10">
      <div className="flex w-full md:w-1/2 flex-col items-center justify-center gap-5 h-full">
        <span className="flex gap-1 py-1 px-4 border rounded-full text-sm md:text-base border-gray-300 text-gray-600 text-center">
          Vidyalankar Polytechnic's Event Management Website
        </span>
        <img
          src={vplogo}
          alt="VP Logo"
          className="w-80 h-auto rounded-md shadow-md"
        />
      </div>

      {/* Right side: Form */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="w-full flex flex-col gap-y-8"
        >
          <div className="">
            <p className="text-green-600 text-4xl font-bold text-center">Welcome</p>
            <p className="text-center text-base text-gray-700">Keep all your credentials safe</p>
          </div>

          <div className="flex flex-col gap-y-5">
            <Textbox
              placeholder="email@example.com"
              type="email"
              name="email"
              label="Email Address"
              className="w-full rounded-full"
              register={register("email", {
                required: "Email Address is required!",
              })}
              error={errors.email ? errors.email.message : ""}
            />

            <Textbox
              placeholder="your password"
              type="password"
              name="password"
              label="Password"
              className="w-full rounded-full"
              register={register("password", {
                required: "Password is required!",
              })}
              error={errors.password ? errors.password.message : ""}
            />

            <MenuBar register={register} errors={errors} />

            <span className="text-sm text-gray-500 hover:text-blue-600 hover:underline cursor-pointer">
              Forget Password?
            </span>

            <Button
              type="submit"
              label="Submit"
              className="w-full h-12 bg-blue-700 text-white rounded-full hover:bg-blue-800"
            />
          </div>
        </form>
      </div>
    </div>
  </div>
);
};
export default Login;
