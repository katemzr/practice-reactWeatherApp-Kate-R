import { useState } from 'react'
import './App.css'
import CityList from './components/CityList';
import CityForecast from './components/CityForecast';


function App() {
  const [currentCity, setCurrentCity] = useState(null);
  return (
    <div>
      <CityList setCurrentCity={setCurrentCity} currentCity={currentCity}/>
      <CityForecast city={currentCity}/>
    </div>
  );
}

export default App
