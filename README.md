# GREEN NEPAL

> Google Maps optimizes for speed. MargSafe optimizes for survival.

GREEN NEPAL is a website that answers climate questions about Nepal, and shows live air quality. Its flagship is **MargSafe**, a road AI that finds the route with the lowest predicted storm risk and shows why. The site runs from a single HTML file, with no server and no API key.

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
* **It happened again in 2026:** From 24 September 2026, days of rain [killed at least 27 people and damaged 31 bridges](https://dailypioneer.com/news/nepal-rain-havoc-claims-27-lives-this-week-officials), and landslides [shut the main highways out of Kathmandu](https://kathmandupost.com/national/2026/09/25/major-highways-hit-by-landslides-as-heavy-rain-persists).
* **Warnings don't reach the driver:** Rain forecasts and river alerts exist, but travelers rarely see them matched to the road they are about to take.
* **A warmer climate makes it worse:** Warmer air holds about 7% more water per degree, so storms drop more rain on the same steep slopes.

## What You Can Do
The site has three views: **Home**, **Dashboard** and **Places**.

### Watch MargSafe handle a real storm
Press **Watch MargSafe in a storm** on the Home page. In about a minute it plays real hourly rain from September 2026:

1. A normal trip from Kathmandu to Narayanghat, with a predicted risk of 7 out of 100.
2. The storm arrives and the predicted risk on the fastest road climbs to 76.
3. MargSafe switches to the Kulekhani road on its own. Its risk is 34, for 20 more minutes of driving.
4. The closures that were really reported appear on the map, with sources.
5. In the September 2024 storm no road passes the check, so it says do not travel.

### Ask a question
* Type a question in plain words, such as "Why are springs drying up in Tansen?", or pick one of seven starter topics.
* Get a direct answer, how the problem happens, what it leads to, and solutions for this week, this year and government.
* Name almost any district, town, river or highway in Nepal. The answer shows which topic and place it understood, and why.
* See quotes from related studies, found live and linked to their sources.

### Check the air
* See the live air quality index (AQI) for 14 places, with health advice.
* Use the 24-hour PM2.5 forecast to find the cleanest daylight hours.
* See the average PM2.5 for each month of 2026 so far.
* Compare places on a color-coded map.

### Plan a safer trip with MargSafe
* 32 highway sections (2,403 km) are scored for landslide and flood risk at the hour you would reach each one.
* Choose a start, a destination, a day and an hour. The dashboard, the map, the answer and the place reports all follow the same trip.
* MargSafe compares the fastest route with the lowest-risk one, and tells you when it is better to wait.
* Use live weather, or replay the September 2024 and September 2026 storms.
* A chart shows how the risk changes with the hour you leave.
* Press **Drive it** to simulate the trip, then **Block road ahead** to see it reroute, turn back or shelter.

### Explore a place
* Turn a 3D globe, then fly to a relief map of Nepal.
* Open a place report with six tabs: Causes, Impacts, Past, Now, Future and Act.
* Add up to 4°C of warming to see the snow line climb and the 2024 storm hit harder.
* See the climate record from 2011 to November 2026.
* Take a four-question quiz on how exposed you are. Your answers stay on your device.
* Share a summary or print a report.

## How to Run It
Open the [live site](https://biwanshrestha.github.io/team-nova/), or run it on your own computer:

1. Download or clone this repository.
2. Double-click `index.html` to open it in any modern browser.

You need an internet connection for the 3D globe, live weather, air quality and studies.

## How MargSafe Decides
MargSafe is a rule-based AI: a risk model built from published science, plus a planner that searches every route and changes its plan when conditions change. It is **not** machine learning, and it was not trained on past accidents. The site shows every number behind a score.

1. **Landslides:** rain over 3 to 72 hours is compared with a published threshold for the Nepal Himalaya, `I = 73.90 × D^-0.79` (Dahal and Hasegawa, 2008), where `I` is rain in mm per hour and `D` is the duration in hours. Steeper hillsides count more.
2. **Flash floods:** short bursts of rain count where the road runs close to a river.
3. **Score:** `1 − (1 − landslide) × (1 − flood) × (1 − terrain)`, shown from 0 to 100. It is not a probability.
4. **Route:** a section at 70 or more is never used. Otherwise MargSafe leaves the fastest road only if that cuts the worst score by 10 or more.

### Predicted risk is not a closure
| On the map | Meaning |
|---|---|
| Green, yellow, orange, red | Predicted risk: low, caution, high, very high |
| White, marked "Closed" | A closure reported by officials or the press, with its source and date |
| Your report | A block you added yourself. It is not verified and stays on your device |

### How it did on roads that really closed
We compared the score with nine reported closures. In September 2024, all six scored 99 or 100 at the hour they were reported. In September 2026, all three scored 10 or less, because landslides came before heavy rain showed in the weather data, and some roads were shut early as a precaution. That is why a verified closure always overrules a prediction.

## Data Sources
| Data | Source |
|---|---|
| Weather forecast and air quality | [Open-Meteo](https://open-meteo.com/) (air quality from the Copernicus model) |
| Storm replays, September 2024 and September 2026 | Hourly rain from Open-Meteo |
| Climate history, 2011 to November 2026 | [NASA POWER](https://power.larc.nasa.gov/) |
| Road closures | Kathmandu Post, The Himalayan Times, OnlineKhabar and Khabarhub, linked in the site |
| Place names | GeoNames, through Open-Meteo |
| Studies | [Europe PMC](https://europepmc.org/), [OpenAlex](https://openalex.org/), [Crossref](https://www.crossref.org/) and Wikipedia |
| Road shapes | © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors |

## Limits
* **This is a prototype, not an official warning.** Check with the Department of Roads, the police or the weather office before you travel.
* The list of verified closures is kept by hand and was last checked on 13 December 2026. A road missing from it may still be closed.
* The risk weights were set by judgment, and nine closures is a small test.
* Air quality comes from a computer model, not street sensors. A street or deep valley can be worse than the number shown.
* Explanations and solutions come from 25 guides written in advance, so some questions have no match.
* Study quotes are picked automatically. Open the source before relying on one.
* Warming views are scenarios, not forecasts.

## Built With
* HTML, CSS and JavaScript
* [Three.js](https://threejs.org/)
* Claude.ai
