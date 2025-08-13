import React, { useState } from 'react'; // Import React and useState hook for managing state
import weatherData from './weatherID';
import './index.css'; // Import CSS for weather icon animations
import { RiMenuSearchLine } from "react-icons/ri";
// import logo from './logo.svg';
// import './App.css';

function App() { // Define the main App component
  const [search, setSearch] = useState("") // State to store the city name user types in
  const [weather, setWeather] = useState(null) // State to store the weather data from API
  const [forecast, setForecast] = useState(null) // State to store the forecast data from API
  // const [city, setCity] = useState(null) // State to store the city name from API
  const [suggestions, setSuggestions] = useState([]) // State to store city suggestions
  const [showSuggestions, setShowSuggestions] = useState(false) // State to control dropdown visibility
  const [selectedIndex, setSelectedIndex] = useState(-1) // State to track selected suggestion with arrow keys
  
  // Function to clear suggestions
  const clearSuggestions = () => {
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };
  
  // Function to fetch city suggestions as user types
  const fetchCitySuggestions = (query) => {
    if (query.length > 2) { // Only search if user typed at least 3 characters
      const encodedQuery = encodeURIComponent(query); // Encode special characters
      fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodedQuery}&limit=5&appid=d888e112d34de95a84cf47b4dbd3d682`)
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          console.log('City suggestions:', data);
          // Check if data is an array and not empty
          if (Array.isArray(data) && data.length > 0) {
            setSuggestions(data);
            setShowSuggestions(true);
            setSelectedIndex(-1); // Reset selection when new suggestions load
          } else {
            clearSuggestions();
          }
        })
        .catch(error => {
          console.error('Error fetching suggestions:', error);
          clearSuggestions(); // Clear suggestions on error
        });
    } else {
      clearSuggestions();
    }
  };
  
  // Function to handle city selection from dropdown
  const handleCitySelect = (selectedCity) => {
    const cityName = `${selectedCity.name}, ${selectedCity.country}`;
    setSearch(cityName);
    clearSuggestions();
    // Trigger weather search for the selected city
    const event = { preventDefault: () => {} }; // Create mock event object
    handleSubmit(event);
  };
  
  // Function to handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleCitySelect(suggestions[selectedIndex]);
        } else {
          handleSubmit(e);
        }
        break;
      case 'Escape':
        clearSuggestions();
        break;
      default:
        // Do nothing for other keys
        break;
    }
  };
  
  // Function to format time in 12-hour format
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };
  
  // Function to process forecast data and get 5-day forecast with max/min temps
  const processForecastData = (forecastData) => {
    try {
      const dailyData = {};
      
      if (!forecastData.list || !Array.isArray(forecastData.list)) {
        throw new Error('Invalid forecast data structure');
      }
      
      // Get current date to filter out today
      const today = new Date();
      const todayString = today.toISOString().split('T')[0];
      
      forecastData.list.forEach(item => {
        if (!item.dt_txt || !item.main || !item.weather || !item.weather[0]) {
          return; // Skip invalid items
        }
        
        const itemDate = new Date(item.dt_txt);
        const itemDateString = itemDate.toISOString().split('T')[0];
        
        // Skip current day - only process future days (tomorrow onwards)
        if (itemDateString <= todayString) {
          return;
        }
        
        if (!dailyData[itemDateString]) {
          dailyData[itemDateString] = {
            date: itemDateString,
            maxTemp: item.main.temp,
            minTemp: item.main.temp,
            description: item.weather[0].description,
            humidity: item.main.humidity,
            weatherId: item.weather[0].id // Store the weather ID for icon
          };
        } else {
          // Update max and min temperatures
          dailyData[itemDateString].maxTemp = Math.max(dailyData[itemDateString].maxTemp, item.main.temp);
          dailyData[itemDateString].minTemp = Math.min(dailyData[itemDateString].minTemp, item.main.temp);
        }
      });
      
      return Object.values(dailyData).slice(0, 5); // Return only first 5 days
    } catch (error) {
      console.error('Error processing forecast data:', error);
      return []; // Return empty array on error
    }
  };
  
  const handleSubmit = (e) => { // Function that runs when user clicks submit button
    e.preventDefault(); // Prevent the default form submission behavior
    console.log(search); // Log the city name to console for debugging
    
    // Clear suggestions when form is submitted
    clearSuggestions();
    
    // Clear previous weather data
    setWeather(null);
    setForecast(null);
    
    const encodedSearch = encodeURIComponent(search); // Encode special characters
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodedSearch}&appid=d888e112d34de95a84cf47b4dbd3d682`) // Make API call to OpenWeatherMap
      .then(response => {
        if (!response.ok) {
          throw new Error(`Weather API error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => { // Handle the JSON data
        console.log(data); // Log the weather data to console
        // Check if data has required properties
        if (data && data.name && data.weather && data.weather.length > 0) {
          setWeather(data); // Store the weather data in the weather state
        } else {
          throw new Error('Invalid weather data received');
        }
      })
      .catch(error => {
        console.error('Error fetching weather:', error);
        // You could add a user-friendly error message here
        alert(`Error fetching weather for ${search}. Please try again.`);
      });

    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodedSearch}&appid=d888e112d34de95a84cf47b4dbd3d682`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Forecast API error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
        // Check if data has required properties
        if (data && data.list && Array.isArray(data.list)) {
          const processedForecast = processForecastData(data); // Process the raw forecast data
          setForecast(processedForecast); // Store the processed 5-day forecast
        } else {
          throw new Error('Invalid forecast data received');
        }
      })
      .catch(error => {
        console.error('Error fetching forecast:', error);
        // Forecast errors are less critical, so we don't show an alert
      });
  }

  return ( // Return the JSX to render on the page
    <div> {/* Main container div */}
      <div className="search-container">
        <form onSubmit={handleSubmit} className="search-form"> {/* Form wrapper to handle Enter key submission */}
          <input 
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              fetchCitySuggestions(e.target.value);
            }}
            onFocus={() => {
              setSearch(""); // Clear the input when clicked
              clearSuggestions(); // Clear any existing suggestions
            }}
            onKeyDown={handleKeyDown} // Add onKeyDown handler
          />
          <button type="submit" className="search-button">
            <RiMenuSearchLine />
          </button>
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestions-container">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`suggestion-item ${index === selectedIndex ? 'selected' : ''}`} // Add selected class
                  onClick={() => handleCitySelect(suggestion)}
                >
                  {suggestion.name}, {suggestion.state && `${suggestion.state}, `}{suggestion.country}
                </div>
              ))}
            </div>
          )}
        </form>
      </div>
      
      {weather && (
        <div className="current-weather-container">
          <div className="current-weather-card">
            <h2>Todays weather in {weather.name}</h2>
            <p className="current-time">Current Time: {formatTime(new Date())}</p>
            <div className="weather-icon-container">
              {(() => {
                const IconComponent = weatherData[weather.weather[0].id]?.icon;
                const category = weatherData[weather.weather[0].id]?.category;
                return IconComponent ? (
                  <IconComponent 
                    className={`weather-icon ${category}`}
                    size={50}
                  />
                ) : null;
              })()}
            </div>
            <div className="weather-info">
              <p className="temperature">Temperature: {Math.round((weather.main.temp - 273.15) * 9/5 + 32)}°F</p>
              <p className="high-low">High: {Math.round((weather.main.temp_max - 273.15) * 9/5 + 32)}°F / Low: {Math.round((weather.main.temp_min - 273.15) * 9/5 + 32)}°F</p>
              <p className="description"> {weather.weather[0].description}</p>
              <p className="humidity">Humidity: {weather.main.humidity}%</p>
            </div>
          </div>
        </div>
      )}
      {forecast && (
        <div className="forecast-container">
          <h2>5-Day Forecast</h2>
          <div className="forecast-cards">
            {forecast.map((item, index) => (
              <div key={index} className="forecast-card">
                <h3>{new Date(item.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</h3>
                <div className="forecast-icon-container">
                  {(() => {
                    // For forecast, we'll use the first weather condition from the day
                    const weatherId = item.weatherId || 800; // Default to clear sky if no weather ID
                    const IconComponent = weatherData[weatherId]?.icon;
                    const category = weatherData[weatherId]?.category;
                    return IconComponent ? (
                      <IconComponent 
                        className={`weather-icon ${category}`}
                        size={40}
                      />
                    ) : null;
                  })()}
                </div>
                <div className="forecast-info">
                  <p className="forecast-temp">High: {Math.round((item.maxTemp - 273.15) * 9/5 + 32)}°F / Low: {Math.round((item.minTemp - 273.15) * 9/5 + 32)}°F</p>
                  <p className="forecast-desc"> {item.description}</p>
                  <p className="forecast-humidity">Humidity: {item.humidity}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App; // Export the App component so it can be used in other files
