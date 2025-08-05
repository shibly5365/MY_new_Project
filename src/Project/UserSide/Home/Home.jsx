import React from 'react'
import Navbar from './Navbar'
import Section from './Section'
import About from './About'
import Category from './Category'
import CustomFeaturedSection from './NewProducts'
import Footer from './Footer'

function Home() {
  return (
    <div>
        <Navbar/>
        <Section/>
        <About/>
        <Category/>
        <CustomFeaturedSection/>
        <Footer/>
      
    </div>
  )
}

export default Home
