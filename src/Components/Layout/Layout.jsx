import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Toaster } from 'react-hot-toast'
import { Outlet } from 'react-router-dom'
import Footer from '../Pages/Footer'



const Layout = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default Layout
