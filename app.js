
let input=document.querySelector("#city-input");
let search_btn=document.querySelector("#search-btn");
let weather_info=document.querySelector(".weather-info");
let city=document.querySelector("#city-name");
let temp=document.querySelector("#temperature");
let description=document.querySelector("#description");
function disp(){
    weather_info.style.display="none";
}
function main(){
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${API_KEY}`;
    let res=getWeather(url);
    res
    .then((result)=>{
        console.log("Result=",result);
        weather_info.style.display="block";
        city.innerHTML=`${result.name}`;
        temp.innerHTML=`${Math.round(result.main.temp-273.15)} <sup>o</sup>C`
        description.innerHTML=result.weather[0].description;
    })
    .catch((err)=>{
        console.log("Error Fetching Data...");
        console.log("Error:",err);
        console.log("API Get status",err.status);
        weather_info.style.display="block";
        city.innerHTML="No such City!";
        temp.innerHTML="<font size=5>Please Correct Your Input!</font>";
        description.innerHTML="Description Not available...";
    })
}
search_btn.addEventListener("click",main)
input.addEventListener("keydown",(event)=>{
    if(event.key==="Enter"){
        console.log("Enter button pressed !");
        console.log(input.value);
        main();
        input.value=""; 

    }
})

async function getWeather(url){
    let f=await axios.get(url);
    // console.log("f=",f);
    return f.data;
}

