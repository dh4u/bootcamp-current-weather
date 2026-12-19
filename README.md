# Current Weather
Autosuggest Cities | Weather in the City |  Weather in Another City | Selecting from Previous Cities
--- | --- | --- | --- 
![](./public/images/CurrentWeather1.png) | ![](./public/images/CurrentWeather2.png) | ![](./public/images/CurrentWeather3.png) | ![](./public/images/CurrentWeather4.png)

This project was for the Full Stack Developer bootcamp I did and was for a lesson on fetching data.

## The Assignment

> * Create a React app that will display the weather in a city of the user’s choice. The user should be able to enter or select the name of the city that they
would like to see the weather for.
>
> * Get the weather by using the OpenWeatherMap API: https://openweathermap.org/current.

## The Solution
I was able to tie my React application with the OpenWeatherMap API. I also used the Google Maps API in order to autosuggest cities.

I have the code hosted for demo at Heroku. It may be a little slow to spin up but you can [see it here](https://dh4u-bootcamp-current-weather.herokuapp.com/).

## Running the Code Locally

[Clone / Download](https://github.com/dh4u/bootcamp-current-weather.git) the project to your computer.

### Get API Keys

You will need to get an API keys for [Google Maps](https://developers.google.com/maps/documentation/javascript/get-api-key) and [OpenWeatherMap](https://home.openweathermap.org/users/sign_up).
<br><br>
Next, save the .env file in the root folder as .env.local (the .env file may be hidden). Edit .env.local and add your API keys. Finally, make sure .env.local is in your gitIgnore file so you don't publish your API keys! 

### Start the code
Open command prompt / terminal for the project folder and then you can run:

#### `npm install`

This will install the node dependencies.

#### `npm run dev`

Runs the Vite development server.<br>
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.
<br>
<br>

***
###### This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

###### Autosuggest functionality was based on this [using Google Maps autosuggest](https://medium.com/@hamza.qaisrani.hq/using-the-google-maps-places-autocomplete-javascript-api-in-a-react-project-5742bab4abc9) tutorial.

### Production

Run `npm run build` followed by `npm start`. The production server binds to
`0.0.0.0` and honors `PORT`, defaulting to 3000. Set the API keys at build time.

## Browser tests

Use Node 22 and run `npm ci`, then `npx playwright install chromium` and `npm run test:e2e`.
The tests build the production app and mock Google Maps and OpenWeather responses.
Set `PLAYWRIGHT_CHROME_PATH` to use an existing Chrome executable.
