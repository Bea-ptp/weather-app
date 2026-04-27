import { useState} from "react";
import translations from "./i18n";
import SearchBar from "./components/SearchBar";
import styled, {keyframes}  from  "styled-components";
import WeatherBox from "./components/WeatherBox";
import WeatherCity from "./components/WeatherCity";
import ForecastContainers from "./components/ForecastContainers";
import ForecastItem from "./components/ForecastItem";

const fadeIn = keyframes `
  from {
    opacity: 0;
    transform: translateY(10px);
}
    to { opacity: 1; transform: translateY(0);
      }
`;  

const AppContainer = styled.div` 
  animation: ${fadeIn} 0.5s ease-in-out;
   max-width: 500px;
   margin: 40px auto;
   padding: 20px;
   background: ${(props) => (props.isNight ? "#1a1a2e" : "#ffffff")};
   color: ${(props)  => (props.isNight ? "#f5f5f5" : "#000000")};
   border-radius: 12px;
   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
   font-family: Arial, sans-serif;
   transition: background 0.5s ease, color 0.5s ease; 

   @media (max-width: 480px) { 
     margin: 20px;
     padding: 15px;
      }  
`;
const LanguageSelect = styled.select`
   padding: 10px;
   border-radius: 8px;
   border: 1px solid #ccc;
   font-size: 16px;
   margin-bottom: 20px;
   background: #f7f7f7;
   cursor: pointer;
   
   &:hover {
     background: #ececec; 
       } 
     `;
const LanguageOption = styled.option`
      font-size: 16px;
`;

const WeatherTemp = styled.p`
  margin: 10px 0 0;
  font-size: 32px;
  color: #007bff;
  font-weight: bold;
  @media (max-width: 480px) {
    font-size: 26px;}
`;

const WeatherIcon = styled.img`
 width: 80px ;
 height:80px;
 margin-top: 10px;

 @media (max-width: 480px) {
   width: 60px;
   height: 60px;
    }
`;

const ErrorMessage = styled.p`
color: #ff4d4d; 
background: #ffe6e6;
padding: 10px;
border-radius: 8px;
text-align: center;
margin-top: 15px;
font-weight: bold;
`;

const Spinner = styled.div`
 margin: 20px auto;
 border: 4px solid #ddd;
 berder-top: 4px solid #007bff;
 border-radius: 50%;
 width: 40px; 
 height: 40px;
 animation: spin 0.8s linear infinite;
 
 @keyframes spin {
   from {transform: rotate(0deg);}
   to {transform: rotate(360deg);}

  }
 `; 
 const WeatherDetail = styled.p`
 margin: 5px 0;

 font-size: 18px;
 color: ${(props)=> (props.isNight ? "#dcdcdc" : "#333")}; 
  `;


// Main App component
function App() { // this is where to add the new code
  const [language, setLanguage] = useState("en");
  const [city, setCity] = useState ("");
  const [weather, setWeather] = useState(null)

  const [error, setError] = useState ("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric"); // State to manage the selected unit (metric = °C or imperial = °F)
  const [forecast, setForecast] = useState([]); // State to store the forecast data

   const apiUrl = "https://api.openweathermap.org/data/2.5/weather";
  
  async function handleSearch() { // Function to handle the search action when the user clicks the search button
       const apiKey = "38cbbb0aad79593904a0fb0690ea975f";
  

    setLoading (true); // Set loading state to true when starting the search
    setError(""); // Clear any previous error messages
    try {
      const response = await fetch(
         `${apiUrl}?q=${city}&appid=${apiKey}&units=metric&lang=${language}`
      );
    
      const data = await response.json (); // converts the raw response into JSON format JSoject 
      setWeather(data); // Update the weather state with the fetched data

         const forecastResponse = await fetch( // Fetch the 5-day forecast
  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=${unit}&lang=${language}`
);

const forecastData = await forecastResponse.json(); // extract the 40 forecast entries 
const forecastList = forecastData.list; // extract the 40 forecast entries 

// convert them into 5 daily forecast entries 
const dailyForecast = getDailyForecast(forecastList);
setForecast(dailyForecast); // Update the forecast state with the daily forecasts

 } catch (error) {
    setError("City not found. Please try again ");
  } 
      setLoading(false); // Set loading state to false after handling the error
  }
  const data = await response.json (); // converts the raw response into JSON format JSoject
  
 setWeather(data); // Update the weather state with the fetched data
  
  
  // Day or night detection
  function isNight (weather) {
    if (!weather || !weather.weather) return false; // Default to day if weather data is not available
    return weather.weather[0].icon.endsWith("n"); // Check if the icon code ends with 'n' for night
  }
 
  // Function to extract daily forecasts from the 5-day forecast data
  function getDailyForecast(list) {
    const daily = {}; // Object to store daily forecasts

    list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0]; // Extract the date part from the datetime string
      if (!daily[date]) {
        daily[date] = item; // Initialize the daily forecast for the date
      }
    });
      return Object.values(daily).slice(0, 5); // Return an array of daily forecasts
  }

  return (
      <AppContainer isNight={isNight(weather)}>

        <h1>{translations[language].title}</h1> {/* Display the translated title based on the selected language */}
        
        <LanguageSelect
        value={language} 
         onChange={(e) => setLanguage(e.target.value)}    
                
        >
                  
          <LanguageOption value="en">EN</LanguageOption>
          <LanguageOption value="fr">FR</LanguageOption>
          <LanguageOption value="es">ES</LanguageOption>
          </LanguageSelect>

          <button onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}>
            {unit === "metric" ? "Switch to °F" : "Switch to °C"}
          </button> 

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch} // Pass the handleSearch function to the SearchBar component
          placeholder={translations[language].searchPlaceholder} // Pass the translated placeholder text
          searchLabel={translations[language].search} // receives the translated buttontext
        />

          {error && <ErrorMessage>{error}</ErrorMessage>} {/* Show error message if there is an error */}
          
          {loading && <Spinner />} {/* Show spinner while loading */}
          
          {weather && weather.main && (       
              <WeatherBox isNight={isNight(weather)}>
                <WeatherCity>{weather.name}</WeatherCity>
                                       
              <WeatherIcon 
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
              alt="Weather icon"
              /> 

              <WeatherTemp>
                {weather.main.temp}°{unit === "metric" ? "C" : "F"}
              </WeatherTemp>

             <WeatherDetail isNight={isNight(weather)}> 
             Humidity: {weather.main.humidity}%
             </WeatherDetail>

             <WeatherDetail isNight={isNight(weather)} >
              Wind: {weather.wind.speed} m/s
             </WeatherDetail> 
            </WeatherBox>
            )}

        {forecast.length > 0 && ( 
      <ForecastContainers>
      <h3>5-Day Forecast</h3>

    {getDailyForecast(forecast).map((day, index) => (
      <ForecastItem key={index}>
        <p>{day.dt_txt.split(" ")[0]}</p>
        <img
          src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
          alt=""
        />
        <p>
          {day.main.temp}°{unit === "metric" ? "C" : "F"}
        </p>
      </ForecastItem>
    ))}
  </ForecastContainers>
)} 

</AppContainer>
);
}

export default App; 



            

 
