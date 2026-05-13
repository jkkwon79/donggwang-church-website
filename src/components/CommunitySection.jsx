import React from 'react';
import '../styles/CommunitySection.css';

function CommunitySection() {
  return (
    <section className="community-section">
      <div className="community-container">
        <div className="community-text">
          <h2>WELCOME TO OUR COMMUNITY</h2>
          <p>
            Moving to a new country can feel exciting, but also lonely and unfamiliar.
            Our International Ministry is a welcoming community for students and friends from all nations.
            No matter where you come from, you are always welcome here.
          </p>
        </div>
        <div className="community-image">
          <img src="/images/community.jpg" alt="Community fellowship with students" />
        </div>
      </div>
    </section>
  );
}

export default CommunitySection;
