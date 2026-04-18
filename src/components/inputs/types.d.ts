import type { Dispatch, SetStateAction } from "react";

export type TUiInputProps = {
  label: string;
  setter: Dispatch<SetStateAction<number>>;
};

type TWeatherCurrent = {
  interval: number;
  temperature_2m: number;
  time: string;
  wind_speed_10m: number;
};

type TWeatherCurrent_units = {
  interval: string;
  temperature_2m: string;
  time: string;
  wind_speed_10m: string;
};

export interface IForecastRes {
  current: TWeatherCurrent;
  current_units: TWeatherCurrent_units;
  elevation: number;
  generationtime_ms: number;
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  utc_offset_seconds: number;
}

export interface IWeatherData {
  temperature: string;
  windSpeed: string;
  time: string;
}
