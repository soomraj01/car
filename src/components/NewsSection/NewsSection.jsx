import React from "react";
import "./NewsSection.css";

const newsData = [
  {
    author: "Max William",
    title: "Nio Unveils the All-New ET7 with Extended Range and Enhanced Autonomy",
    description:
      "Nio’s commitment to convenience and sustainability grows with our expanding network of battery swap stations across Europe, enabling drivers to charge on the go with ease and efficiency. Join us in revolutionizing electric mobility.",
    date: "14 March 2024",
  },
  {
    author: "Sophie Chang",
    title: "NIO Unveils New Solar Roof Technology to Enhance Efficiency",
    description:
      "NIO is pushing the boundaries of renewable energy with its latest solar roof technology, designed to blend seamlessly with modern architecture while maximizing energy capture. Discover how this innovation could change your home.",
    date: "20 March 2024",
  },
  {
    author: "Liam Rodriguez",
    title: "NIO Launches Innovative Hybrid Model for Urban Commuters",
    description:
      "NIO introduces its new hybrid vehicle, engineered specifically for city driving. This model combines electric efficiency with the reliability of traditional fuel, ensuring a smooth ride while reducing your carbon footprint.",
    date: "25 March 2024",
  },
];

const NewsSection = () => {
  return (
    <div className="news-container">
      <div className="news-header">
        <h2>Stay Connected with Nio’s Latest News and Updates</h2>
        <p>
          Stay up-to-date with the latest from Nio. From groundbreaking technology
          advancements to exclusive community events and sustainability initiatives,
          explore how Nio is driving the future of electric mobility.
        </p>
      </div>

      <div className="news-cards">
        {newsData.map((item, index) => (
          <div className="news-card" key={index}>
            <span className="author">{item.author}</span>
            <h3>{item.title}</h3>
            <p className="desc">{item.description}</p>

            <div className="news-bottom">
              <span className="date">{item.date}</span>
              <button className="arrow-btn">❯</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;
