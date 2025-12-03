import React, { useState } from "react";
import "./ComfortSection.css";

const ComfortSection = () => {
  const slider1 = [
    "/comfort/slide1.png",
    "/comfort/slide2.png",
    "/comfort/slide3.png",
  ];

  const slider2 = [
    "/comfort/interior1.png",
    "/comfort/interior2.png",
    "/comfort/interior3.png",
  ];

  const [index1, setIndex1] = useState(0);
  const [index2, setIndex2] = useState(0);

  const prev1 = () => setIndex1((i) => (i - 1 + slider1.length) % slider1.length);
  const next1 = () => setIndex1((i) => (i + 1) % slider1.length);

  const prev2 = () => setIndex2((i) => (i - 1 + slider2.length) % slider2.length);
  const next2 = () => setIndex2((i) => (i + 1) % slider2.length);

  return (
    <div className="comfort-container">

      <h2 className="comfort-title">
        Bussiness Class-Inspired, for A Comfortable Ride
      </h2>

      {/* Top Section */}
      <div className="comfort-top">
        <img src="/comfort/main1.png" className="comfort-big-img" />

        <div className="comfort-slider-box">
          <button className="arrow left" onClick={prev1}>❮</button>
          <img src={slider1[index1]} className="comfort-slider-img" />
          <button className="arrow right" onClick={next1}>❯</button>

          <h3>Exterior Elegance on Every Drive</h3>
          <p>
            Designed for both beauty and function, its sharp contours 
            enhance performance while turning heads.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="comfort-bottom">

        <div className="comfort-info">
          <h3>Interior Into the Future of Comfort</h3>
          <p>
            Every detail, from ambient lighting to the seamless digital 
            displays, is crafted to elevate your driving experience.
          </p>
        </div>

        <div className="comfort-slider-box bottom-slider">
          <button className="arrow left" onClick={prev2}>❮</button>
          <img src={slider2[index2]} className="comfort-slider-img" />
          <button className="arrow right" onClick={next2}>❯</button>
        </div>

        <img src="/comfort/main2.png" className="comfort-big-img2" />
      </div>

    </div>
  );
};

export default ComfortSection;
