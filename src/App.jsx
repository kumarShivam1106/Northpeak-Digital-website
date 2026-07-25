import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Results from './components/Result'
import Pricing from './components/pricing'
import Contact from './components/contact'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Results />
      <Pricing />
      <Contact />
      <Footer />

    </div>
  )
}

export default App
