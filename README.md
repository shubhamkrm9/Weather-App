Weather Finder=>
A clean, modern, and responsive weather application built with HTML, CSS, and JavaScript. This app allows users to get real-time weather data for any city in the world by leveraging the OpenWeatherMap API.

Features=>
Real-Time Weather Data: Get the current temperature, weather conditions, and city name.
Dynamic UI: The interface updates instantly with the fetched weather information.
City Search: Users can search for any city globally.
Responsive Design: Looks great on all devices, from mobile phones to desktops.
Error Handling: Provides clear feedback to the user if a city is not found or an error occurs.
User-Friendly Input: Works with both the "Search" button and the "Enter" key.

Technologies Used=>
HTML5: For the basic structure and content of the app.
CSS3: For styling, including the modern glassmorphism card effect and responsive design with Flexbox.
JavaScript (ES6+): For the core application logic, including API calls and DOM manipulation.
Axios: A promise-based HTTP client for making requests to the API.
OpenWeatherMap API: Used to fetch the live weather data.

How It Works=>
The application captures user input from the search field. When the user clicks "Search" or presses "Enter", an asynchronous function is triggered. This function constructs the API request URL with the user's city and the unique API key.

Using Axios, it sends a GET request to the OpenWeatherMap API. The response is handled as a Promise. If the request is successful, the returned JSON data is used to update the DOM, displaying the city name, temperature (converted from Kelvin to Celsius), and weather description. If the request fails (e.g., city not found), a user-friendly error message is displayed instead.