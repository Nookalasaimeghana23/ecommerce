import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { _auth } from '../../Backend/firebase';
import { toast } from 'react-hot-toast'

const Login = () => {
  let boothni = useNavigate();
  const initialState = {
    Email: "",
    password: ""
  };

  let [data, setData] = useState({
    "Email": "",
    "password": ""
  })

  function handleChange(e) {
    const value = e.target.value;
    const name = e.target.name;

    setData({
      ...data,
      [name]: value
    });
  }

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let userData = await signInWithEmailAndPassword(_auth, data.Email, data.password)
      if (userData.user.emailVerified === true) {
        toast.success("Logged in Successfully")
        setTimeout(() => {
          boothni("/");
          window.location.assign("");
        }, 200);
        
      }
      else {
        toast.error("Please verify your email.");
        setData(initialState);
      }
    } catch (err) {
      toast.error(err.message.slice(10))
      setData(initialState);
    }
  }


  return (
    <section className='bg-teal-500 h-screen flex justify-center items-center'>
      <section className='bg-white p-8 rounded-lg shadow-lg w-96 flex justify-center items-center'>
        <form action="" onSubmit={handleSubmit}>
          <h1 className='font-bold text-center'>
            Login
          </h1> <br />

          <input
            type="text"
            placeholder='Enter your Email'
            value={data.Email}
            onChange={handleChange}
            className=' w-full border border-black rounded focus:outline-none p-2 focus:border-black'
            name="Email"
          /><br /> <br />


          <input
            type="Password"
            placeholder='Enter Password'
            value={data.password}
            onChange={handleChange}
            className=' w-full border border-black rounded focus:outline-none p-2 focus:border-black'
            name="password"
          /><br /><br />


          <h4 className="text-teal-600 font-medium ">Forgot Password ?</h4>

          <br />
          <button className='w-full bg-teal-600 text-white p-2 rounded  '>
            Login
          </button>

          <div className="flex justify-center gap-2 mt-4">
            <h4>Don't have an account?</h4>
            <Link
              to="/Register"
              className="text-teal-600 font-medium ">
              Sign Up
            </Link>
          </div>
        </form>
      </section>
    </section>
  )
}

export default Login;