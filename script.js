document.addEventListener("DOMContentLoaded", ()=>{
    const cityInput = document.getElementById("city-input");
    const getWheatherbtn = document.getElementById("get-wheather-btn");
    const WheatherInfo = document.getElementById("wheather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");

    const API_KEY = "68d34c218bed4b59ac687e323e1a2908";

    getWheatherbtn.addEventListener('click' ,async ()=>{
        const cityName = cityInput.value.trim()
        if(!cityName) return;

        try {
            const wheatherData = await fetchWheatherData(cityName);
            displayWheatherData(wheatherData);
        } catch (error) {
            showError();
        }
    })




    async function fetchWheatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&unit=metric&appid=${API_KEY}`;
        const response = await fetch(url);
        console.log(typeof response);
        console.log('response', response);

        if(!response.ok){
            throw new Error("city not found");
        }
        const data = await response.json();
        return data;

    }

    function displayWheatherData(data){
        console.log(data);
        const {name, main, weather} = data;
        cityNameDisplay.textContent = name;
        temperatureDisplay.textContent = `Temperature : ${main.temp}`;
        descriptionDisplay.textContent = `weather : ${weather[0].description}`;

        WheatherInfo.classList.remove('hidden');
        errorMessage.classList.add('hidden')
    }

    function showError(){
        WheatherInfo.classList.remove('hidden');
        errorMessage.classList.add('hidden')
    }
    
})