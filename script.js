document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById("city-input")
    const getWeatherBtn = document.getElementById("get-weather-btn")
    const weatherinfo = document.getElementById("weather-info")
    const errormessage = document.getElementById("error-message")
    const citynameDisplay = document.getElementById("city-name")
    const temperatureDisplay = document.getElementById("temperature")
    const descriptionDisplay = document.getElementById("description")

    const API_KEY = "07c5f1e8f044c3a4c4530f73626f1ebe" // env variable

    getWeatherBtn.addEventListener('click',async ()=>{
        const city = cityInput.value.trim()
        if(!city) return ""

        // sever may throw an error
        try {
           const weatherData =  await fetchWeatherData(city) // server migh take some time to respond so wait for it
            displayWeatherData(weatherData)
        } catch (error) {
            showError()
        }
    })

    async function fetchWeatherData(city){
        // gets the data
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

        const response = await fetch(url)
        console.log(typeof response)
        console.log("Response", response)

        if(!response.ok){
            throw new error ("City Not found")
        }

        const data = await response.json() // yes response is already am object , but we need a json object
        return data
    }

    function displayWeatherData(data){
        console.log(data);
        
        const {name, main, weather} = data
        citynameDisplay.textContent = name
        temperatureDisplay.textContent = `Tenperature: ${main.temp}`
        descriptionDisplay.textContent = `Weather: ${weather[0].description}`


        // Unlock the display
        weatherinfo.classList.remove("hidden")
        errormessage.classList.add("hidden")
    }

    function showError(){
        weatherinfo.classList.add("hidden")
        errormessage.classList.remove("hidden")
    }
})