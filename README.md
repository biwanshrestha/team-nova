# GREEN NEPAL

> Google Maps optimizes for speed. MargSafe optimizes for survival.

GREEN NEPAL is a website that answers climate questions about Nepal, and shows live air quality. Its flagship is **MargSafe**, a road AI that finds the route with the lowest predicted storm risk and shows why. The site runs from a single HTML file, with no server and no API key.

**Live site: [biwanshrestha.github.io/team-nova](https://biwanshrestha.github.io/team-nova/)**

**Demo video: [Watch on Google Drive](https://drive.google.com/file/d/1SVbwauMdBTfzW39dfEAKQR_q_Mbm5cIP/view?usp=sharing)**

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

## Features

**MargSafe, the road AI**
* Finds the road with the lowest predicted storm risk
* Scores 32 highway sections (2,403 km) for landslides and floods
* Shows the reasons behind every score
* Marks reported closures separately, with sources
* Says when to wait, or not to travel
* Simulates the drive, and reacts when a road is blocked
* Plays a one-minute demo of the real September 2026 storm
* Replays the September 2024 storm too

**Ask a question**
* Answers climate questions in plain words
* Covers 7 topics and recognizes 124 places in Nepal
* Gives causes, effects and solutions
* Finds related studies live, with links

**Air quality**
* Live AQI for 14 places, with health advice
* 24-hour forecast with the cleanest daylight hours
* Monthly averages for 2026
* Color-coded AQI map

**Explore Nepal**
* 3D globe and relief map
* Place reports with six tabs: Causes, Impacts, Past, Now, Future and Act
* Climate record from 2011 to November 2026
* Warming slider, up to +4°C
* Quiz on your own risk

**Everywhere**
* One trip stays in sync on every screen
* Share a summary or print a report
* Works on phones and tablets

## Screenshots

| Home | Dashboard |
|---|---|
| ![Home page with the 3D globe](screenshots/home.jpg) | ![Dashboard with the question box and trip form](screenshots/dashboard.jpg) |
| **MargSafe changes the road** | **Reported closures in white** |
| ![MargSafe choosing the Kulekhani road in the 2026 storm](screenshots/margsafe-storm.jpg) | ![Map with closed roads in white](screenshots/road-closures.jpg) |
| **Air quality** | **AQI map** |
| ![Air quality panel](screenshots/air-quality.jpg) | ![Map of Nepal with AQI numbers](screenshots/aqi-map.jpg) |

| Answer | Why this score | Phone |
|---|---|---|
| ![Answer to a question about landslides in Ilam](screenshots/answer.jpg) | ![Reasons behind a risk score](screenshots/why-this-score.jpg) | ![Storm demo on a phone](screenshots/phone.jpg) |

**Place report with the warming slider**

![Place report for Khumbu at +2°C](screenshots/place-report.jpg)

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
