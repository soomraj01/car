import React, { useState } from "react";
import "./CarSlider.css";

const cars = [
  {
    name: "ET7",
    bgText: "ET7",
    img: "/cars/car1.png",
    range: "610 KM/H",
    speed: "200 KM/H",
    accel: "0–100 KM/H",
    battery: "100 KWH"
  },
  {
    name: "ES8",
    bgText: "ES8",
    img: "/cars/car2.png",
    range: "580 KM/H",
    speed: "195 KM/H",
    accel: "0–100 KM/H",
    battery: "92 KWH"
  },
  {
    name: "ES7",
    bgText: "ES7",
    img: "/cars/car3.png",
    range: "600 KM/H",
    speed: "205 KM/H",
    accel: "0–100 KM/H",
    battery: "100 KWH"
  },
  {
    name: "ET5",
    bgText: "ET5",
    img: "/cars/car4.png",
    range: "560 KM/H",
    speed: "190 KM/H",
    accel: "0–100 KM/H",
    battery: "85 KWH"
  },
  {
    name: "EC6",
    bgText: "EC6",
    img: "/cars/car5.png",
    range: "540 KM/H",
    speed: "188 KM/H",
    accel: "0–100 KM/H",
    battery: "82 KWH"
  }
];

const CarSlider = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % cars.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + cars.length) % cars.length);
  };

  const car = cars[index];

  return (
    <div className="slider-container">
      <h1 className="bg-text">{car.bgText}</h1>

      <button className="arrow left" onClick={prevSlide}>❮</button>

      <img src={car.img} className="car-img" />

      <button className="arrow right" onClick={nextSlide}>❯</button>

      <div className="specs">
        <div><h4>Range</h4><p>{car.range}</p></div>
        <div><h4>Top Speed</h4><p>{car.speed}</p></div>
        <div><h4>Acceleration</h4><p>{car.accel}</p></div>
        <div><h4>Battery</h4><p>{car.battery}</p></div>
      </div>
    </div>
  );
};

export default CarSlider;
