import React from 'react';
import '../styles/ActivitySection.css';

function ActivitySection() {
  const activities = [
    'Worship & Community',
    'Cooking Fellowship',
    'Care & Support',
    'Life Counseling'
  ];

  return (
    <section className="activity-section">
      <div className="activity-container">
        <div className="activity-image">
          <img src="/images/worship.jpg" alt="Worship at Donggwang Church" />
        </div>
        <div className="activity-text">
          <h2>WHAT WE DO</h2>
          <ul className="activity-list">
            {activities.map((activity, idx) => (
              <li key={idx}>• {activity}</li>
            ))}
          </ul>
          <p>
            We worship together, share meals, encourage one another, and help international students adjust to life in Korea with love and care.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ActivitySection;
