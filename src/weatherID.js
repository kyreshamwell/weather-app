import { 
  WiThunderstorm, 
  WiRain, 
  WiSnow, 
  WiFog, 
  WiDaySunny, 
  WiCloudy,
  WiRainMix,
  WiDust,
  WiTornado,
  WiStrongWind
} from 'react-icons/wi';

const weatherData = {
    // Thunderstorm (2xx) - All thunderstorm codes use same icon
    200: { 
      description: "Thunderstorm with light rain", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    201: { 
      description: "Thunderstorm with rain", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    202: { 
      description: "Thunderstorm with heavy rain", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    210: { 
      description: "Light thunderstorm", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    211: { 
      description: "Thunderstorm", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    212: { 
      description: "Heavy thunderstorm", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    221: { 
      description: "Ragged thunderstorm", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    230: { 
      description: "Thunderstorm with light drizzle", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    231: { 
      description: "Thunderstorm with drizzle", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
    232: { 
      description: "Thunderstorm with heavy drizzle", 
      category: "thunderstorm",
      icon: WiThunderstorm
    },
  
    // Drizzle (3xx) - All drizzle codes use rain icon
    300: { 
      description: "Light intensity drizzle", 
      category: "drizzle",
      icon: WiRain
    },
    301: { 
      description: "Drizzle", 
      category: "drizzle",
      icon: WiRain
    },
    302: { 
      description: "Heavy intensity drizzle", 
      category: "drizzle",
      icon: WiRain
    },
    310: { 
      description: "Light intensity drizzle rain", 
      category: "drizzle",
      icon: WiRain
    },
    311: { 
      description: "Drizzle rain", 
      category: "drizzle",
      icon: WiRain
    },
    312: { 
      description: "Heavy intensity drizzle rain", 
      category: "drizzle",
      icon: WiRain
    },
    313: { 
      description: "Shower rain and drizzle", 
      category: "drizzle",
      icon: WiRain
    },
    314: { 
      description: "Heavy shower rain and drizzle", 
      category: "drizzle",
      icon: WiRain
    },
    321: { 
      description: "Shower drizzle", 
      category: "drizzle",
      icon: WiRain
    },
  
    // Rain (5xx) - All rain codes use same icon
    500: { 
      description: "Light rain", 
      category: "rain",
      icon: WiRain
    },
    501: { 
      description: "Moderate rain", 
      category: "rain",
      icon: WiRain
    },
    502: { 
      description: "Heavy intensity rain", 
      category: "rain",
      icon: WiRain
    },
    503: { 
      description: "Very heavy rain", 
      category: "rain",
      icon: WiRain
    },
    504: { 
      description: "Extreme rain", 
      category: "rain",
      icon: WiRain
    },
    511: { 
      description: "Freezing rain", 
      category: "rain",
      icon: WiRainMix
    },
    520: { 
      description: "Light intensity shower rain", 
      category: "rain",
      icon: WiRain
    },
    521: { 
      description: "Shower rain", 
      category: "rain",
      icon: WiRain
    },
    522: { 
      description: "Heavy intensity shower rain", 
      category: "rain",
      icon: WiRain
    },
    531: { 
      description: "Ragged shower rain", 
      category: "rain",
      icon: WiRain
    },
  
    // Snow (6xx) - All snow codes use same icon
    600: { 
      description: "Light snow", 
      category: "snow",
      icon: WiSnow
    },
    601: { 
      description: "Snow", 
      category: "snow",
      icon: WiSnow
    },
    602: { 
      description: "Heavy snow", 
      category: "snow",
      icon: WiSnow
    },
    611: { 
      description: "Sleet", 
      category: "snow",
      icon: WiRainMix
    },
    612: { 
      description: "Light shower sleet", 
      category: "snow",
      icon: WiRainMix
    },
    613: { 
      description: "Shower sleet", 
      category: "snow",
      icon: WiRainMix
    },
    615: { 
      description: "Light rain and snow", 
      category: "snow",
      icon: WiRainMix
    },
    616: { 
      description: "Rain and snow", 
      category: "snow",
      icon: WiRainMix
    },
    620: { 
      description: "Light shower snow", 
      category: "snow",
      icon: WiSnow
    },
    621: { 
      description: "Shower snow", 
      category: "snow",
      icon: WiSnow
    },
    622: { 
      description: "Heavy shower snow", 
      category: "snow",
      icon: WiSnow
    },
  
    // Atmosphere (7xx) - Grouped by type
    701: { 
      description: "Mist", 
      category: "atmosphere",
      icon: WiFog
    },
    711: { 
      description: "Smoke", 
      category: "atmosphere",
      icon: WiFog
    },
    721: { 
      description: "Haze", 
      category: "atmosphere",
      icon: WiFog
    },
    731: { 
      description: "Sand/dust whirls", 
      category: "atmosphere",
      icon: WiDust
    },
    741: { 
      description: "Fog", 
      category: "atmosphere",
      icon: WiFog
    },
    751: { 
      description: "Sand", 
      category: "atmosphere",
      icon: WiDust
    },
    761: { 
      description: "Dust", 
      category: "atmosphere",
      icon: WiDust
    },
    762: { 
      description: "Volcanic ash", 
      category: "atmosphere",
      icon: WiFog
    },
    771: { 
      description: "Squalls", 
      category: "atmosphere",
      icon: WiStrongWind
    },
    781: { 
      description: "Tornado", 
      category: "atmosphere",
      icon: WiTornado
    },
  
    // Clear (800)
    800: { 
      description: "Clear sky", 
      category: "clear",
      icon: WiDaySunny
    },
  
    // Clouds (80x)
    801: { 
      description: "Few clouds (11-25%)", 
      category: "clouds",
      icon: WiDaySunny
    },
    802: { 
      description: "Scattered clouds (25-50%)", 
      category: "clouds",
      icon: WiCloudy
    },
    803: { 
      description: "Broken clouds (51-84%)", 
      category: "clouds",
      icon: WiCloudy
    },
    804: { 
      description: "Overcast clouds (85-100%)", 
      category: "clouds",
      icon: WiCloudy
    }
  };

export default weatherData;