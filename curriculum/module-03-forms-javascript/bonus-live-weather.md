# Bonus: Live weather with fetch

This lesson goes beyond the class days. It finishes task 5 of the project brief ("create a forecast information" page, design idea <https://www.cp24.com/weather>) using the weather page layout from module 2.

## Goal
Get real data from the internet and put it on the page.

## Topics
- What an API is; JSON
- `fetch(url)`, `await response.json()`, `async` functions
- `try` / `catch` when the internet or the API fails
- Arrays inside the data: `data.daily.time[i]`, `data.daily.temperature_2m_max[i]`

## The data
[Open-Meteo](https://open-meteo.com/en/docs) is free for non-commercial use and needs no API key. Paste this into the browser to see the JSON:

```
https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FToronto
```

## Build it into NB News
Read [`site/js/weather.js`](../../site/js/weather.js):
1. `describeWeather(code)` uses `switch (true)` (day 14) to turn a weather code into words and a Bootstrap icon.
2. `loadWeather()` fetches the data, fills in the current conditions, and builds 7 forecast cards with `forEach` and a template literal (day 15).
3. If anything fails, `catch` keeps the sample numbers and shows a message.

**Try it:** change `city` to your own city's latitude and longitude.
