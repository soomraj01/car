import React from 'react'
import "./Hero.css"
import hero_img from "../../assets/hero-section.png"

const Hero = () => {
  return (
    <div className='hero'>

      {/* Background Large Text */}
      <h1 className="hero-bg-text">LIMITLESS</h1>

      {/* Car Image */}
      <img src={hero_img} className="hero-image" alt="hero car" />

      {/* Scroll Down */}
      <div className="scroll-indicator">
        <span>↓</span>
      </div>

    </div>
  )
}

export default Hero
