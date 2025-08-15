
const weatherForm = document.querySelector(".weatherForm")
const cityInput = document.querySelector(".cityInput")
const card = document.querySelector(".card")
let danIliNoc;
const apiKey = "062dcf43aaee825302225e3f46b0809c";

weatherForm.addEventListener("submit",async event =>{
    event.preventDefault();
    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData)
            console.log(weatherData)
        }
        catch(error){
            console.error(error)
            displayError(error)
        }
        
    }
    else{
        displayError("Please enter a city!")
    }
})

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    
    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error("could not fetch wather data!")
    }
    return await response.json();

}
function displayWeatherInfo(data){
     
    const { name: city,
         main: {temp,humidity,osjecaj},
         weather:[{description,id}],
         timezone,
    } = data;


    card.textContent = "";
    card.style.display = "flex";

     // Odredi da li je dan ili noć
     const dayOrNight = determineDayOrNight(timezone);

// U displayWeatherInfo funkciji
if (dayOrNight === "Dan") {
    card.classList.remove("night");
    card.classList.add("day");
    console.log("Dan: Promenjena pozadina na dnevnu.");
} else {
    card.classList.remove("day");
    card.classList.add("night");
    console.log("Noć: Promenjena pozadina na noćnu.");
}

    
    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp-273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = "Vlažnost zraka: "+ humidity +"%";
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay")
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidtiyDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

}
function getWeatherEmoji(weatherId){

    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "🌩";
        
        case (weatherId >= 300 && weatherId < 400):
            return "🌧";
    
        case (weatherId >= 500 && weatherId < 600):
            return "🌧";
        
        case (weatherId >= 600 && weatherId < 700):
            return "❄";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫";
        case (weatherId === 800):
            return "☀";
        case (weatherId >= 801 && weatherId < 810):
            return "☁";
        default:
            return "❓"
            
            
        
    }

}
function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay)
}


function determineDayOrNight(timezoneOffset) {
    // Trenutno UTC vreme u milisekundama
    const trenutnoUtc = new Date();

    // Lokalno vreme
    const lokalnoVreme = new Date(trenutnoUtc.getTime() + timezoneOffset * 1000);

    // Sat iz lokalnog vremena (lokalno vreme koristi lokalni `getHours`)
    const sati = lokalnoVreme.getUTCHours();

    console.log("Trenutno UTC vreme:", trenutnoUtc.toISOString());
    console.log("Lokalno vreme:", lokalnoVreme.toISOString());
    console.log("Sati lokalnog vremena:", sati);
    console.log("Timezone offset (u sekundama):", timezoneOffset);

    // Provera da li je dan ili noć
    return (sati >= 6 && sati < 18) ? "Dan" : "Noć";
}
