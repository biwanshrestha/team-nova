# GREEN NEPAL

> Google Maps optimizes for speed. MargSafe optimizes for survival.

GREEN NEPAL is a website that answers climate questions about Nepal, shows live air quality, and finds the road most likely to stay open. It runs from a single HTML file, with no server and no API key.

**Live site: [biwanshrestha.github.io/team-nova](https://biwanshrestha.github.io/team-nova/)**

## Team
**Team Nova** (Team 34)

* Biwan Shrestha
* Pranish Man Singh Basnyat
* Samip Panta
* Swastik Bikram Bista

## The Problem
* **Maps choose speed over safety:** Navigation apps send drivers down the shortest road, even when the slope above it is about to fail.
* **Landslides kill people on the road:** On 12 July 2024, a landslide at Simaltal [swept two buses into the Trishuli River](https://kathmandupost.com/national/2024/07/13/54-still-missing-after-landslide-sweeps-two-buses-into-trishuli), and more than 50 people were lost. That September, [at least 30 people died](https://kathmandupost.com/national/2024/09/29/death-toll-from-jhyaple-khola-landslide-hits-30) when a landslide buried vehicles at Jhyaple Khola.
* **One storm can cut off the capital:** The September 2024 floods killed [more than 230 people](https://reliefweb.int/report/nepal/nepal-2024-september-floods-and-landslides-situation-report-4-16-october-2024) and blocked the roads into Kathmandu.
* **Warnings don't reach the driver:** Rain forecasts and river alerts exist, but travelers rarely see them matched to the road they are about to take.
* **A warmer climate makes it worse:** Warmer air holds about 7% more water per degree, so storms drop more rain on the same steep slopes.

## What You Can Do
The site has three views: **Home**, **Dashboard** and **Places**.

### Ask a question
* Type a question in plain words, such as "Why are springs drying up in Tansen?", or pick one of seven starter topics.
* Get a direct answer, how the problem happens, what it leads to, and solutions for this week, this year and government.
* See quotes from related studies, found live and linked to their sources.

### Check the air
* See the live air quality index (AQI) for 14 places, with health advice.
* Use the 24-hour PM2.5 forecast to find the cleanest daylight hours.
* Compare places on a color-coded map.

### Plan a safer trip with MargSafe
* 32 highway sections (2,403 km) are scored for landslide and flood risk at the hour you would reach each one.
* MargSafe compares the fastest route with the safest one, and tells you when it is better to wait.
* Use live weather, or replay the September 2024 storm.
* Press **Drive it** to simulate the trip, then **Block road ahead** to see it reroute, turn back or shelter.

### Explore a place
* Turn a 3D globe, then fly to a relief map of Nepal.
* Open a place report with six tabs: Causes, Impacts, Past, Now, Future and Act.
* Add up to 4°C of warming to see the snow line climb and the 2024 storm hit harder.
* Take a four-question quiz on how exposed you are. Your answers stay on your device.
* Share a summary or print a report.

## How to Run It
Open the [live site](https://biwanshrestha.github.io/team-nova/), or run it on your own computer:

1. Download or clone this repository.
2. Double-click `index.html` to open it in any modern browser.

You need an internet connection for the 3D globe, live weather, air quality and studies.

**Try this:** in Places, choose **Sept 2024 storm** in MargSafe, set Kathmandu to Narayanghat, and move the departure to 27 Sept, 08:00. MargSafe picks the Kulekhani road, which takes 20 minutes longer but avoids the high-risk Mugling road.

## How MargSafe Scores a Road
The landslide check uses a published rainfall threshold for the Himalaya, `I = 73.90 × D^-0.79` (Dahal and Hasegawa, 2008), where `I` is rain in mm per hour and `D` is the duration in hours. The score also takes in the steepness of the slope and the distance to the river.

## Data Sources
| Data | Source |
|---|---|
| Weather forecast and air quality | [Open-Meteo](https://open-meteo.com/) (air quality from the Copernicus model) |
| 15 years of climate history | ERA5 through Open-Meteo, with a saved NASA POWER record as backup |
| Studies | [Europe PMC](https://europepmc.org/), [OpenAlex](https://openalex.org/), [Crossref](https://www.crossref.org/) and Wikipedia |
| Road shapes | © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors |

## Limits
* **This is a prototype, not an official warning.** Check with the Department of Roads, the police or the weather office before you travel.
* Air quality comes from a computer model, not street sensors. A street or deep valley can be worse than the number shown.
* Explanations and solutions come from 25 guides written in advance, so some questions have no match.
* Study quotes are picked automatically. Open the source before relying on one.
* Warming views are scenarios, not forecasts.

## Built With
* HTML, CSS and JavaScript
* [Three.js](https://threejs.org/)
* Claude.ai
