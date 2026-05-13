import React from 'react';
import '../styles/InfoSection.css';

function InfoSection() {
  const naverMapUrl = 'https://map.naver.com/index.nhn?query=세상의빛동광교회';
  const googleMapUrl = 'https://maps.app.goo.gl/xNaVYPuz37np8KLD6';
  const instagramUrl = 'https://www.instagram.com/donggwang__church';

  return (
    <section className="info-section">
      <div className="footer-wrapper">
        <div className="map-qr-container">
          <a href={naverMapUrl} target="_blank" rel="noopener noreferrer" className="map-button naver">
            <span>🗺️</span>
            <span>Naver Map</span>
          </a>
          <a href={googleMapUrl} target="_blank" rel="noopener noreferrer" className="map-button google">
            <span>🗺️</span>
            <span>Google Map</span>
          </a>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="map-button instagram">
            <span>📷</span>
            <span>Instagram</span>
          </a>
        </div>
        <div className="info-wrapper">
          <div className="info-item">
            <span className="info-label">ADDRESS</span>
            <span className="info-text">130, Gyeonginyet-ro, Sosa-gu, Bucheon-si, Gyeonggi-do, Republic of Korea</span>
          </div>
          <div className="info-item">
            <span className="info-label">LOCATION</span>
            <span className="info-text">Vision Hall, 1st Floor</span>
          </div>
          <div className="info-item">
            <span className="info-label">TIME</span>
            <span className="info-text">Every Sunday 11:30 a.m.</span>
          </div>
          <div className="info-item">
            <span className="info-label">CONTACT</span>
            <span className="info-text phone">Pastor John, 010-5197-5505</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InfoSection;
