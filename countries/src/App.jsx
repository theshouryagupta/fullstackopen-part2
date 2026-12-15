import { useState, useEffect } from 'react';
import axios from 'axios';

const api_key = import.meta.env.VITE_OPEN_WEATHER_KEY;

const App = () => {
  const [value, setValue] = useState('');
  const [countries, setCountries] = useState([]);
  const [message, setMessage] = useState(null);
  const [displayCountry, setDisplayCountry] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);

  useEffect(() => {
    if (value) {
      axios
        .get('https://studies.cs.helsinki.fi/restcountries/api/all')
        .then((response) => {
          const filteredResults = response.data.filter((country) =>
            country.name.common.toLowerCase().includes(value.toLowerCase()),
          );
          if (filteredResults.length > 10) {
            setMessage('Too many matches, specify another filter');
          } else if (filteredResults.length === 1) {
            setDisplayCountry(filteredResults[0]);
          } else {
            setCountries(filteredResults);
          }
        });
    }
  }, [value]);

  useEffect(() => {
    if (displayCountry) {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${displayCountry.capitalInfo.latlng[0]}&lon=${displayCountry.capitalInfo.latlng[1]}&appid=${api_key}&units=metric`,
        )
        .then((response) => {
          setCurrentWeather({
            temp: response.data.main.temp,
            wind: response.data.wind.speed,
            icon: response.data.weather[0].icon,
          });
        });
    }
  }, [displayCountry]);

  const handleOnChange = (e) => {
    setValue(e.target.value);
    setCountries([]);
    setMessage(null);
    setDisplayCountry(null);
    setCurrentWeather(null);
  };

  const selectCountry = (country) => {
    setDisplayCountry(country);
    setCountries([]);
    setValue('');
    setMessage(null);
  };

  return (
    <>
      <div>
        find countries <input value={value} onChange={handleOnChange} />
      </div>
      {message !== null && <p>{message}</p>}
      <div>
        {countries.map((country) => (
          <p key={country.name.common}>
            {country.name.common}{' '}
            <button onClick={() => selectCountry(country)}>Show</button>
          </p>
        ))}
      </div>
      {displayCountry !== null && (
        <>
          <div>
            <h1>{displayCountry.name.common}</h1>
          </div>
          <div>
            <p>Capital {displayCountry.capital[0]}</p>
            <p>Area {displayCountry.area}</p>
          </div>
          <div>
            <h2>Languages</h2>
            <ul>
              {Object.keys(displayCountry.languages).map((language) => (
                <li key={language}>{displayCountry.languages[language]}</li>
              ))}
            </ul>
          </div>
          <img src={displayCountry.flags.png} />
        </>
      )}
      {currentWeather !== null && (
        <>
          <h2>Weather in {displayCountry.capital[0]}</h2>
          <p>Temperature {currentWeather.temp} Celsius</p>
          <img
            src={`https://openweathermap.org/payload/api/media/file/${currentWeather.icon}.png`}
          />
          <p>Wind {currentWeather.wind}</p>
        </>
      )}
    </>
  );
};

export default App;
