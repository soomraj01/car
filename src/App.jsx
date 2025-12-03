import React from 'react'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import CarSlider from './components/CarSlider/CarSlider'
import ComfortSection from './components/ComfortSection/ComfortSection'
import NewsSection from './components/NewsSection/NewsSection'
import CommunitySection from './components/CommunitySection/CommunitySection'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'

const App = () => {
  return (
    <div className='hero'>
      <Header/>
      <Hero/>
      <About/>
      <CarSlider/>
      <ComfortSection/>
      <NewsSection/>
      <CommunitySection/>
      <Footer/>
    </div>

  )
}

export default App
