import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Programs from '../components/Programs'
import Impact from '../components/Impact'
import Gallery from '../components/Gallery'

const Home = () => {

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Impact />
      <Gallery />
    </div>
  )
}

export default Home;