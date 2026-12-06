import requests

from pprint import pprint

API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"  # get a free key at openweathermap.org

city= input("Enter the city/location")
# https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

base_url = "https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+API_KEY
weather_info = requests.get(base_url).json()

pprint(weather_info)
