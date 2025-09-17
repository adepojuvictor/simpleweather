const API_KEY = "571958142b584996b4c105324251609"
const searchQuery = document.querySelector("#searchQuery");
const searchlocation = document.querySelector(".location");
//const searchIcon = document.querySelector(".search-icon");
const weatherCodition = document.querySelector(".condition");
const searchTemperature = document.querySelector(".temperature");
const weatherImage = document.querySelector(".weather-img");
const searchlgbtn = document.querySelector("#search-lg-btn");
//searchIcon.addEventListener("click", getWeatherData);
searchlgbtn.addEventListener("click", getWeatherData);

async function getWeatherData() {
    try{
     const result = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${searchQuery.value}`)
     const weatherInfo = await result.json();
     searchlocation.innerText = weatherInfo.location.name;
     searchTemperature.innerText = weatherInfo.current.temp_c + "°C";
     weatherCodition.innerText = weatherInfo.current.condition.text;
     weatherImage.src = weatherInfo.current.condition.icon;
    }catch(error){
        console.error("Error fetching weather data:", error);
    }
}

