import { getPlantCareAdvice } from "./utils.js";

export async function requestWeather(city) {
  try {
    let res1 = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`,
    );
    let json1 = (await res1.json()).results[0];

    let latitude = json1.latitude;
    let longitude = json1.longitude;
    if (!latitude || !longitude) throw new Error("data missing");

    let res2 = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`,
    );

    let json2 = await res2.json();
    const current = json2.current;

    return {
      id: json1.id,
      name: json1.name,
      country: json1.country,
      temperature: current.temperature_2m,
      windSpeed: current.wind_speed_10m,
      precipitation: current.precipitation,
      advice: getPlantCareAdvice(current.temperature_2m, current.precipitation),
    };
  } catch (er) {
    throw new Error("error while fetching: ", er);
  }
}

// fetch plates data from local plants.json
export async function requestKpis() {
  try {
    let plants = JSON.parse(localStorage.getItem("plants"));

    if (!plants) {
      let res = await fetch("./plants.json");
      let data = await res.json();
      plants = data.plants;
      localStorage.setItem("plants", JSON.stringify(plants));
    }

    return {
      total_references: plants.length,
      total_quantity: plants.reduce((acc, a) => acc + a.quantity, 0),
      total_value: plants.reduce((acc, a) => acc + a.quantity * a.price, 0),
    };
  } catch (err) {
    throw new Error("Error fetching plants data");
  }
}
