import { weatherData } from "../mockData/data"



export default function CityList({currentCity, setCurrentCity}) {
    return (
        <div>
            <h1>Pick a City to View the Weather</h1>
            <ul>
                {Object.keys(weatherData).map((cityName) => (
                    <li key={cityName} onClick={() => setCurrentCity(cityName)} style={{fontWeight: cityName === currentCity ? "bold" : "normal"}}>{cityName}</li>
                ))}
            </ul>
        </div>
    )
}