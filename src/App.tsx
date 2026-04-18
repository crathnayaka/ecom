import { useEffect, useState } from "react";
import UiInput from "./components/inputs/ui-input";
import type { IForecastRes, IWeatherData } from "./components/inputs/types";

const App = () => {
  console.log("App");

  const [weatherData, setWeatherData] = useState<IWeatherData>({
    temperature: "",
    windSpeed: "",
    time: "",
  });
  const [lat, setLat] = useState<number>(0);
  const [lon, setLon] = useState<number>(0);

  useEffect(() => {
    // dataFetch();
  }, []);

  const dataFetch = () => {
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`
    )
      .then((res) => res.json())
      .then((data: IForecastRes) => {
        const dataformat: IWeatherData = {
          temperature: `${data.current.temperature_2m} ${data.current_units.temperature_2m}`,
          windSpeed: `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`,
          time: data.current.time,
        };
        console.log(dataformat);
        setWeatherData(dataformat);
        // console.log(data.current_units);
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <div className="w-[80%] h-[80%] flex flex-col gap-5 bg-gray-200 p-5 rounded-md drop-shadow-md">
        <section>
          <p>Temperature: {weatherData.temperature}</p>
          <p>Wind Speed: {weatherData.windSpeed}</p>
          <p>Time: {weatherData.time}</p>
        </section>
        {/* input section */}
        <section className=" w-full flex flex-col gap-5">
          <UiInput label="Latitude" setter={setLat} />
          <UiInput label="Longitude" setter={setLon} />
          <button
            onClick={dataFetch}
            className="w-full py-1.5 px-5 rounded-md text-center bg-orange-500 font-semibold"
          >
            Search
          </button>
        </section>
      </div>
    </div>
  );
};

export default App;
