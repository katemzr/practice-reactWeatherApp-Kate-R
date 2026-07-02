import { weatherData } from "../mockData/data";
import { useState } from 'react';

export default function CityForecast({city}) {
    const [forecastData, setForecastData] = useState(null);
    return (
        <div>
            {forecastData ? (
                <div>
                <h2>{city}</h2>
                <p>{forecastData.summary}</p>
                <p>{forecastData.details}</p>
                </div>)
                :
                (<p>Please select a city!</p>)}
        </div>
    );

}