
import HomeScreen from './Pages/HomePage/HomeScreen';
import NavBar from './Component/Navbar';
import {BrowserRouter as Router,Route, Routes  } from 'react-router-dom'
import RouteConfig from './Utils/Routes/Routes';
import './App.css';

function App() {
  return (
    <div>
      <NavBar/>
      <RouteConfig/>
      
    </div>
 
  );
}

export default App;
