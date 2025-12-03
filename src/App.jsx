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
    <div className="app">
      
      <Header />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="vehicles">
        <CarSlider />
      </section>

      <section id="technology">
        <ComfortSection />
      </section>

      <section id="news">
        <NewsSection />
      </section>

      <section id="community">
        <CommunitySection />
      </section>

      <section id="contact">
        <Footer />
      </section>

    </div>
  )
}

export default App
