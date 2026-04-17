async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = "3bfc359952bb929439b09f2425336a3f";
  const result = document.getElementById("weatherResult");

  if (!city) {
    alert("Please enter a city");
    return;
  }

  result.innerHTML = "Loading...";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      result.innerHTML = "City not found ❌";
      return;
    }

    const temp = data.main.temp;
    const weather = data.weather[0].description;

    result.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡️ Temperature: ${temp}°C</p>
      <p>🌥️ Condition: ${weather}</p>
    `;

  } catch (error) {
    console.log(error);
    result.innerHTML = "Something went wrong. Please try again.";
  }
}