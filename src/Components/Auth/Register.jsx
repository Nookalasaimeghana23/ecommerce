import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { _auth } from '../../Backend/firebase';
import { toast } from 'react-hot-toast'


const Register = () => {


  const boothni = useNavigate();
  let [data, setData] = useState({
    "username": "",
    "Email": "",
    "password": "",
    "ConfirmPassword": ""
  })

  function handleChange(e) {
    const value = e.target.value;
    const name = e.target.name;

    setData({
      ...data,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (data.password !== data.ConfirmPassword) {
      toast.error("Passwords do not match");
      setData({
        ...data,
        password: "",
        ConfirmPassword: ""
      });
      return;
    }


    try {
      const FirebaseUser = await createUserWithEmailAndPassword(
        _auth,
        data.Email,
        data.password
      );

      await updateProfile(FirebaseUser.user, {
        displayName: data.username,
        photoURL:
          "https://img.magnific.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80",
      });

      await sendEmailVerification(FirebaseUser.user);

      toast.success("Registration successful! Please verify your email before logging in.");
      setTimeout(() => {
        boothni("/login");
      }, 200);

    } catch (err) {
      toast.error(err.message.slice(10));
      console.log(err);
    }
  }

  return (
    <section className='bg-teal-500 h-screen flex justify-center items-center'>
      <section className='bg-white p-8 rounded-lg shadow-lg w-96 flex justify-center items-center'>
        <form  onSubmit={handleSubmit}>
          <h1 className='font-bold text-center'>
            Sign Up
          </h1> <br />

          <input
            type="text"
            placeholder='Enter UserName'
            value={data.username}
            onChange={handleChange}
            className=' w-full border border-black rounded focus:outline-none p-2 focus:border-black'
            name="username"
          /><br /> <br />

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
            placeholder='Create Password'
            value={data.password}
            onChange={handleChange}
            className=' w-full border border-black rounded focus:outline-none p-2 focus:border-black'
            name="password"
          /><br />  <br />

          {/* <FaEye className='top-4px'/> */}

          <input
            type="Password"
            placeholder='Confirm Password'
            value={data.ConfirmPassword}
            onChange={handleChange}
            className=' w-full border border-black rounded focus:outline-none p-2 focus:border-black'
            name="ConfirmPassword"
          /><br />  <br />


          <button className='w-full bg-teal-600 text-white p-2 rounded  '>
            Sign Up
          </button>

          <div className="flex justify-center gap-2 mt-4">
            <h4>Already have an account?</h4>
            <Link
              to="/login"
              className="text-teal-600 font-medium "
            >
              Login
            </Link>
          </div>
        </form>
      </section>
    </section>
  )
}

export default Register











