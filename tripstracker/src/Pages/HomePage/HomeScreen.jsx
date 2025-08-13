import React from 'react';
import HomeScreenView from './HomeScreenView';
import NavBar from '../../Component/Navbar';
import { useHomeScreenLogic } from './HomeScreenLogic';

const HomeScreen = () => {
  const { showReport, toggleReport } = useHomeScreenLogic();

  return (
    
    <div>
    <HomeScreenView
      showReport={showReport}
      toggleReport={toggleReport}
    />
    </div>
    
  );
};

export default HomeScreen;
