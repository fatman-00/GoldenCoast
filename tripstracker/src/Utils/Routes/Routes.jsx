// RouteConfig.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from '../../Component/Navbar';
import HomeScreen from '../../Pages/HomePage/HomeScreen';
import Tripform from '../../Pages/TripsDetailForm/TripsDetailsForm'
import RoutesConst from '../Routes/RoutesConfig'


export default function RouteConfig() {
  return (
    <div>
     
      <Router>
        <Routes>
          <Route path={RoutesConst.HOME} element={<HomeScreen />} />
          <Route path={RoutesConst.TRIPFORM} element={<Tripform/>} /> 
          <Route path = {RoutesConst.TEST2} element={<h1>This is the second Page</h1>}/>
        </Routes>
      </Router>
    </div>
    
  );
}
