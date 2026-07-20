import React from 'react'
import Logo from './logo'
import Menu from './Menu'
import Footer from '../Pages/Footer'
import Homepage from '../Home/Homepage'
import { Toaster } from 'react-hot-toast'

const Navbar = () => {
  return (
    <>
      <section className="bg-teal-200 text-black  flex  justify-between h-[75px] px-[20px] py-[20px] gap-5 font-normal">
        <Toaster/>
        <Logo />
        <Menu />
      </section>
      
    </>
  )
}

export default Navbar