import React from "react";
import "./CommunitySection.css";

const CommunitySection = () => {
  return (
    <div className="community-container">
      <div className="community-content">
        <h2>Be Part of the CAR Community</h2>

        <p>
          Join a community that’s redefining what it means to drive. As a member
          of the Nio family, you gain access to exclusive events, insights, and a
          network of like-minded individuals who share a passion for innovation
          and sustainability.
        </p>

        <button className="community-btn">
          Join Our Community <span>❯</span>
        </button>
      </div>
    </div>
  );
};

export default CommunitySection;
