import React from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import CommunitySection from './components/CommunitySection';
import ActivitySection from './components/ActivitySection';
import InfoSection from './components/InfoSection';

function App() {
  return (
    <div className="app">
      <HeroSection />
      <CommunitySection />
      <ActivitySection />
      <InfoSection />
    </div>
  );
}

export default App;
