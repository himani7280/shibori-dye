import React from 'react'
import Header from './components/home/Header'
import Hero from './components/home/Hero'
import About from './components/home/About'
import Service from './components/home/Service'
import Gallery from './components/home/Gallery'
import Contact from './components/home/Contact'
import Footer from './components/home/Footer'
import ColorCollection from './components/home/ColorCollection'
import DyeTechniques from './components/home/DyeTechniques'
import Testimonials from './components/home/Testimonials'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <About/>
      <Service/>
      <ColorCollection/>
      <Gallery/>
      <DyeTechniques/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App