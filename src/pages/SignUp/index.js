
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { useContext, useEffect, useState } from 'react';
import { MdMobileFriendly } from "react-icons/md";
import { FaEyeSlash } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import Checkbox from '@mui/material/Checkbox';
import { IoMdHome } from "react-icons/io";
import { Mycontext } from '../../App';
import { create } from '../../RestApi';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

export const Signup = () => {

    const [focusIdx, setfocusIdx] = useState(null);
    const [ispassword1, setispassword1] = useState(true);
    const [ispassword2, setispassword2] = useState(true);
    const [isloading, setIsloading] = useState(false);
    const [payload, setPayload] = useState({
        "name": "",
        "email": "",
        "password": "",
        "confirmpassword": "",
        "phone": "",
        "isAdmin": false
    });

    const navigate = useNavigate();
    const context = useContext(Mycontext);

    const handleChange = async (e) => {
        console.log(e.target.value);
        setPayload({ ...payload, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!payload.name || !payload.email || !payload.password || !payload.confirmpassword || !payload.phone) {
            return context.setalertBox({
                open: true,
                color: 'error',
                msg: 'All fields are required!'
            })
        }

        if (payload.password !== payload.confirmpassword) {
            return context.setalertBox({
                open: true,
                color: 'error',
                msg: 'Confirm Password does not match!'
            })
        }

        if (payload.password.length < 4 || payload.password.length > 10) {
            return context.setalertBox({
                open: true,
                color: 'error',
                msg: 'Password length must be b/w [4-10]'
            })
        }

        try {
            setIsloading(true);
            const response = await create(`${process.env.REACT_APP_SERVER_URL}/auth/signup`, payload);
            setIsloading(false);
            setPayload({
                name: "",
                email: "",
                password: "",
                confirmpassword: "",
                phone: ""
            })

            context.setalertBox({
                open: true,
                color: 'success',
                msg: 'Register Successful!'
            })

            navigate('/');

        } catch (error) {
            setIsloading(false);
            console.log('Error in SignUp', error?.response?.data?.msg);
            context.setalertBox({
                open: true,
                color: 'error',
                msg: error?.response?.data?.msg
                // msg: 'Signup Failed!'
            })
        }

    }
    useEffect(() => {
        context.setheadershow(false);
    }, [])

   return (
  <div className="flex flex-col md:flex-row items-center min-h-screen bg-gradient-to-r from-gray-200 to-gray-100">
    {/* Left Section */}
    <div className="w-full md:w-1/2 p-6 sm:p-10 md:p-16 lg:p-24 flex flex-col gap-5">
      <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-center md:text-left">
        BEST UX/UI FASHION <span className="text-blue-600">ECOMMERCE DASHBOARD</span> & ADMIN PANEL
      </h1>
      <p className="text-base sm:text-lg text-center md:text-left">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text...
      </p>
      <div className="flex justify-center md:justify-start">
        <Link to="/">
          <Button
            style={{
              textTransform: "none",
              fontSize: "15px",
              backgroundColor: "blue",
              color: "white",
              padding: "10px 25px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
            }}
          >
            <IoMdHome style={{ fontSize: "25px", paddingRight: "5px" }} />
            Go To Home
          </Button>
        </Link>
      </div>
    </div>

    {/* Right Section */}
    <div className="w-full md:w-1/2 bg-gray-200 py-10 px-6 sm:px-10 lg:px-20">
      <div className="max-w-md mx-auto bg-white rounded-[10px] p-6 sm:p-8 flex flex-col gap-5 shadow">
        <h1 className="font-bold text-[22px] text-center">Register a new account</h1>
        <form onSubmit={handleSubmit} autoComplete="off" className="flex flex-col gap-4">
          {/* Name */}
          <div className={`relative ${focusIdx === 0 ? "focus" : ""}`}>
            <FaUserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-xl opacity-60" />
            <input
              onFocus={() => setfocusIdx(0)}
              onChange={handleChange}
              type="text"
              name="name"
              value={payload?.name}
              placeholder="enter your name"
              className="w-full px-10 py-2 border rounded"
            />
          </div>

          {/* Email */}
          <div className={`relative ${focusIdx === 1 ? "focus" : ""}`}>
            <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-xl opacity-60" />
            <input
              onFocus={() => setfocusIdx(1)}
              onChange={handleChange}
              type="text"
              name="email"
              value={payload?.email}
              placeholder="enter your email"
              className="w-full px-10 py-2 border rounded"
              autoComplete="off"
            />
          </div>

          {/* Password */}
          <div className={`relative ${focusIdx === 2 ? "focus" : ""}`}>
            <RiLockPasswordFill className="absolute left-3 top-1/2 -translate-y-1/2 text-xl opacity-60" />
            {ispassword1 ? (
              <FaEye
                onClick={() => setispassword1(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xl opacity-60 cursor-pointer"
              />
            ) : (
              <FaEyeSlash
                onClick={() => setispassword1(true)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xl opacity-60 cursor-pointer"
              />
            )}
            <input
              onFocus={() => setfocusIdx(2)}
              onChange={handleChange}
              name="password"
              value={payload?.password}
              type={ispassword1 ? "password" : "text"}
              placeholder="enter your password"
              className="w-full px-10 py-2 border rounded"
              autoComplete="new-password"
            />
          </div>

          {/* Confirm Password */}
          <div className={`relative ${focusIdx === 3 ? "focus" : ""}`}>
            <IoShieldCheckmark className="absolute left-3 top-1/2 -translate-y-1/2 text-xl opacity-60" />
            {ispassword2 ? (
              <FaEye
                onClick={() => setispassword2(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xl opacity-60 cursor-pointer"
              />
            ) : (
              <FaEyeSlash
                onClick={() => setispassword2(true)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xl opacity-60 cursor-pointer"
              />
            )}
            <input
              onFocus={() => setfocusIdx(3)}
              onChange={handleChange}
              name="confirmpassword"
              value={payload?.confirmpassword}
              type={ispassword2 ? "password" : "text"}
              placeholder="confirm your password"
              className="w-full px-10 py-2 border rounded"
            />
          </div>

          {/* Phone */}
          <div className={`relative ${focusIdx === 4 ? "focus" : ""}`}>
            <MdMobileFriendly className="absolute left-3 top-1/2 -translate-y-1/2 text-xl opacity-60" />
            <input
              onFocus={() => setfocusIdx(4)}
              onChange={handleChange}
              name="phone"
              value={payload?.phone}
              type="text"
              placeholder="enter your phone no"
              className="w-full px-10 py-2 border rounded"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2 text-sm">
            <Checkbox {...label} />
            <p>I agree to all the terms & conditions</p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            style={{
              color: "white",
              fontWeight: "bold",
              backgroundColor: "blue",
              padding: "10px",
              textTransform: "none",
              fontSize: "16px",
              width: "100%",
            }}
          >
            Sign Up
            {isloading && (
              <Box sx={{ display: "flex", marginLeft: "10px" }}>
                <CircularProgress size={24} style={{ color: "white" }} />
              </Box>
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 h-[1px] bg-gray-400"></div>
          <div className="text-sm text-gray-600">or</div>
          <div className="flex-1 h-[1px] bg-gray-400"></div>
        </div>

        {/* Google Auth */}
        <Button
          style={{
            fontWeight: "bold",
            padding: "10px",
            textTransform: "none",
            fontSize: "16px",
            width: "100%",
            border: "1px solid blue",
          }}
        >
          <FcGoogle style={{ marginRight: "10px", fontSize: "24px" }} />
          Sign In With Google
        </Button>

        {/* Already Registered */}
        <p className="text-center text-sm">
          Already Registered?
          <Link to="/login">
            <button className="ml-2 font-bold text-blue-800 hover:underline">Sign In</button>
          </Link>
        </p>
      </div>
    </div>
  </div>
);

}
