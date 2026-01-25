import React, { useState } from "react";
import "./WeatherForecast.css";
import axios from "axios";

export default function WeatherForecast(props) {
  let [loaded, setLoaded] = useState(false);
  let [forecast, setForecast] = useState(null);

  function handleResponse(response) {
    setForecast(response.data.daily);
    console.log(forecast);
    setLoaded(true);
  }

  if (loaded) {
    return (
      <div className="WeatherForecast">
        <div className="row">
          <div className="col">
            <div className="WeatherForecast-day">Thu</div>
            <div className="WeatherForecast-icon">Icon</div>
            <span className="WeatherForecast-temperature-max">
              {forecast[0].temperature.maximum}°
            </span>
            <span className="WeatherForecast-temperature-min">
              {forecast[0].temperature.minumum}°
            </span>
          </div>
        </div>
      </div>
    );
  } else {
    let apiKey = "1dd3bcb8741dt0aoe047389dbb6b5df4";
    let query = props.city;
    let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${query}&key=${apiKey}&units=metric`;

    axios.get(apiUrl).then(handleResponse);

    return "Loading...";
  }
}
