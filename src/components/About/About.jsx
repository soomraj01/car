import React from 'react';
import "./About.css";
import about_img from "../../assets/hero-section.png";

const About = () => {
  return (
    <section className="about">
      <div className="about-left">
        <h2>About NIO</h2>

        <p>
          NIO is revolutionizing mobility with innovative electric vehicles,
          blending technology, sustainability, and luxury to promote a cleaner,
          smarter, more connected world.
        </p>

        <div className="about-stats">
          <div>
            <h3>90+</h3>
            <p>Global Markets</p>
          </div>

          <div>
            <h3>500+</h3>
            <p>Active Forums</p>
          </div>

          <div>
            <h3>10K</h3>
            <p>Drivers Satisfied</p>
          </div>
        </div>

        <button className="about-btn">
          About NIO <span>❯</span>
        </button>
      </div>

      <div className="about-right">
        <img src={about_img} alt="About Vehicle" />
      </div>
    </section>
  );
};

export default About;
