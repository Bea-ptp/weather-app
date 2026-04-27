🌦️ Weather App — React Project
A simple beginner‑friendly weather application built during a 6‑month web development bootcamp.
Users can search for a city and view current weather, humidity, wind speed, and a 5‑day forecast.
The app also includes a Celsius/Fahrenheit toggle, multi‑language support (English, French and Spanish), and day/night themes.

📌 Features
. Search for any city to get live weather data
. Toggle between Celsius / °C  and Fahrenheit / °F
. 5-day weather forecast
. Humidity and wind speed display
. Automatic day/night theme 
. Multi-language support (English, French, Spanish)
. Error handling for invalid cities and API issues
.. Styled Components for UI and animations  

🛠️ Technologies Used 

Frontend 
. React ( main framework for building the UI)
. Javascript
. Styled-Components (styling and theming)
.Fetch API (call to the OpenWeatherMap API)

External API
. / weather endpoint for current weather 
. / forecast endpoint for 5-day forecast

You will need your own API key from: https://openweathermap.org/api

📸 Screenshots 
 Main weather Screen (.public/screenshots/screenshot25.png) handling errors
 Main weather Screen (.public/screenshots/screenshot24.png) webpack compiled successfully
 Main weather screen (.public/screenshots/screenshot44.png) Full app display


📁 Project Structure
src / 

. App.js (main component: logic, API calls, UI structure)
. App.css (global styles)
. index.js (React entry point)
. components/ (Reusable components: SearchBar, Spinner )

App.js responsibilities 
. Stores all states (city, weather, forecast, loading, error, language)
. Handles API calls
. Run helper functions 
. renders the main UI (WeatherBox, Forecast, Error messages, etc)

public/
. screenshots (images used in the README)
. index.html (root HTML file)

Components folder
. Searchbar

 🚀 How to Install and Run the Project
  1. Download or clone the project/ Clone the repository
  2. Install dependencies (npm install)
  3. Add your OpenWeathermap API key 
  4. Start the development server (npm start) the app will opens automatically at : http://localhost: 3000 

  🧪 How to Use the App
  1.  The user types a city name in the search bar 
  2. Clicks Search
  3. The app sends a request to the OpenWeatherMap API
  4. The response is stored in REACT state using useState. 
  3. The UI updates to show  : temperature, humidity, wind speed, weather icon, 5-day forecast ( styled_components)
  4. Use the °C / °F toggle to switch units
  5. Use the language selector to change the UI language 
  6. Error messages appear if the city is invalid or the API fails. 
    

⚠️ Error Handling
The app shows clear messages for 
. Empty input ( "Please enter a city name")
. Invalid City ( message error, "404", "city not found")
. Network/API errors ("An error occured. Please try again")
. Missing data


🧩 What Was Challenging
This project helps me practice several skills, deepen some and learn new ones. Among the many difficulties I faced here are the main ones : 
. Understanding how to fetch data from API
. Managing multiple pieces of state in REACT ( weather, forecast, loading, error)
. Handling errors properly 
. Styling the UI and making it responsive

These challenges help me understand and practice React on my own and therefore reinforcce my knowledge. 

🌟 What I Enjoyed
 Despite these challenges, I really enjoyed building this projet. 
 Some highlights: 
 . Learning how to use styled-components 
 . the Celsius/Fahrenheit toggle
 . Making the app multilingual (English, French, Spanish)

 🐞Known issues
   . I encountered a ESLint error related to my async/await in my App.js 
   . VS Code displays brown squares during editing. 
   . The multi-language support to include more languages
  


 🚀Future improvements 
 . Fix the ESLint error and restore full functionality of the app
 . Add more detailed weather  information


 This project made me feel like I still have a lot to learn to beome a developer. For eah feature, I had to rely on what I had learned but also do some researh on my own and practice before implimenting it.   



Notes for instructor 

Hello,  
This project reflects both what I've learned so far in the bootcamp and on my own but also the challenges I'm still figuring out . I ran into a few technical issues including some Vs Code display quirks and ESLint errors that slowed me down. The app was working earlier ( I included sgreenshots) and I kept trying to fix the issues with the knowledge I have right now. 

Even though the submission is later that the original deadline, I continued working because I wanted to understand the concepts properly and turn in  a clean  and fully workable code/app. Building this project helped me practice REACT components, API calls, async/await _all things are still new to me. It wasn't easy but I learned a lot . 

Thank you for taking the time to review my work and help me grow through this journey


