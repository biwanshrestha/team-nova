# team-nova
# SafeWay

> Google Maps optimizes for speed. SafeWay optimizes for survival.

## The Problem
* **Maps choose speed over safety:** Navigation apps send drivers down the shortest road, even when the slope above it is about to fail.
* **Landslides kill people on the road:** On 12 July 2024, a landslide at Simaltal [swept two buses into the Trishuli River](https://kathmandupost.com/national/2024/07/13/54-still-missing-after-landslide-sweeps-two-buses-into-trishuli), and more than 50 people were lost. That September, [at least 30 people died](https://kathmandupost.com/national/2024/09/29/death-toll-from-jhyaple-khola-landslide-hits-30) when a landslide buried vehicles at Jhyaple Khola.
* **One storm can cut off the capital:** The September 2024 floods killed [more than 230 people](https://reliefweb.int/report/nepal/nepal-2024-september-floods-and-landslides-situation-report-4-16-october-2024) and blocked the roads into Kathmandu.
* **Warnings don't reach the driver:** Rain forecasts and river alerts exist, but travelers rarely see them matched to the road they are about to take.
* **A warmer climate makes it worse:** Warmer air holds about 7% more water per degree, so storms drop more rain on the same steep slopes.

## What it does
Every monsoon, heavy rain triggers landslides and flash floods along Nepal's main highways, stranding drivers for hours or putting lives at risk. Standard navigation apps still send people down the shortest route—even when a river gorge or steep hillside is about to give way.

**SafeWay** scores landslide and flood risk across Nepal's highway corridors in real time and automatically suggests a safer open route before a roadblock traps travelers.

## Features
* **Route Risk Scoring (0–100):** Compares the fastest route against safer alternate corridors—for example, Kathmandu → Pokhara (Prithvi Highway vs. the Dhading–Gorkha–Damauli ridge route) and Kathmandu → Narayangadh/Chitwan (Mugling river gorge vs. Kanti Lokpath–Hetauda).
* **Heavy Monsoon Simulation:** A one-click stress test showing how intense rain spikes risk along dangerous stretches like Kurintar–Mugling and Simaltal, switching the recommended route automatically.
* **AI Corridor Briefing:** Explains in plain language why a stretch of road is risky right now and what route to take instead.
* **Interactive Map:** Dark-mode map built with Leaflet.js showing color-coded routes and specific hazard hotspots.

## Built With
* HTML5 & Tailwind CSS
* JavaScript
* Leaflet.js & OpenStreetMap
* Claude.ai

## How to Run It
1. Download or clone the `safeway/` folder.
2. Double-click `index.html` to open it in any browser
