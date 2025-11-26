import React from 'react'
// import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import About from './About'
import Contact from './Contact'
import Projects from './Projects'

const ProtectedLayout = () => {
  return (
    <>
      <div className=''>
        <Navbar />
        <HeroSection/>
        <About/>
        <Projects/>
        <Contact/>
        <Footer />
      </div>

    </>
  )
}

export default ProtectedLayout