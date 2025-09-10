import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import {
  WiThermometer,
  WiDaySunny,
  WiCloud,
  WiRain,
  WiRaindrop,
  WiStrongWind,
  WiSunrise,
  WiSunset,
} from "react-icons/wi";
import { motion } from "framer-motion";

export default function App() {
  const [dataapi, setdataapi] = useState(null);
  const [loc, setloc] = useState("cairo");
  const [result, setresult] = useState(false);

  async function getdata(city) {
    let { data } = await axios.get(
      `https://api.weatherapi.com/v1/forecast.json?key=f46e62af281747fbb7795953250709&q=${city}&days=1`
    );
    setdataapi(data);
    setresult(true);
  }

  useEffect(() => {
    getdata(loc);
  }, []);

  const search = (e) => {
    if (e.key === "Enter") {
      getdata(loc);
    }
  };

  return (
    <div className="cont">
      <div className="container mt-5 text-white">
        <div className="row justify-content-center">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="col-lg-6"
          >
            <input
              type="text"
              placeholder="Enter your city..."
              className="form-control mb-4 shadow-lg search-input"
              onChange={(e) => setloc(e.target.value)}
              onKeyDown={search}
            />
          </motion.div>

          <div className="col-lg-8">
            {dataapi && result && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="p-4 weather-card"
              >
                <h3 className="mb-3">
                  <FaMapMarkerAlt /> {dataapi.location.name},{" "}
                  {dataapi.location.country}
                </h3>
                <h4>
                  <WiThermometer /> {dataapi.current.temp_c}°C
                </h4>
                <p className="lead d-flex align-items-center">
                  {dataapi.current.condition.text.includes("Sunny") && (
                    <WiDaySunny size={40} />
                  )}
                  {dataapi.current.condition.text.includes("Cloud") && (
                    <WiCloud size={40} />
                  )}
                  {dataapi.current.condition.text.includes("Rain") && (
                    <WiRain size={40} />
                  )}
                  <span className="ms-2">{dataapi.current.condition.text}</span>
                </p>
                <div className="extra mt-3 text-start">
                  <p>
                    <WiRaindrop size={30} /> Humidity:{" "}
                    {dataapi.current.humidity}%
                  </p>
                  <p>
                    <WiStrongWind size={30} /> Wind: {dataapi.current.wind_kph}{" "}
                    km/h
                  </p>
                  <p>
                    <WiSunrise size={30} /> Sunrise:{" "}
                    {dataapi.forecast.forecastday[0].astro.sunrise}
                  </p>
                  <p>
                    <WiSunset size={30} /> Sunset:{" "}
                    {dataapi.forecast.forecastday[0].astro.sunset}
                  </p>
                </div>
                <img
                  src={dataapi.current.condition.icon}
                  alt="weather icon"
                  className="weather-icon"
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
