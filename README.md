<div align="center">

# VAJRA

### India's Aerospace Physics Simulator

[![Live App](https://img.shields.io/badge/LAUNCH_APP-vajra--indian--aerospace.streamlit.app-ff9933?style=for-the-badge&logo=streamlit&logoColor=white)](https://vajra-indian-aerospace.streamlit.app)

[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![Streamlit](https://img.shields.io/badge/Streamlit-1.30+-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)](https://streamlit.io)
[![Plotly](https://img.shields.io/badge/Plotly-Interactive_Charts-3F4F75?style=flat-square&logo=plotly&logoColor=white)](https://plotly.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**11 platforms. 12 physics models. 5 mission challenges. Live satellite tracking.**

Built on textbook equations, and every chart says where its numbers come from.

[Launch App](https://vajra-indian-aerospace.streamlit.app) | [Features](#features) | [Physics](#physics-models) | [Run Locally](#run-locally)

</div>

---

## What is VAJRA?

An interactive simulator for exploring the physics behind India's most advanced aerospace systems, using simplified models you can read and check.

Fly the **Tejas** through its Mach envelope and watch the shockwave cone form. Launch a **PSLV** through 4 stage separations. Guide an **Akash missile** to intercept. Bring **Gaganyaan** home through the re-entry corridor without killing the crew. Track **Indian satellites** moving across the globe in real time.

> Built by a Class 12 student. Runs entirely in the browser. Zero installation needed.

---

## 3D Hangar

Twelve pages open with a real-time 3D model in its own setting: jets on a wet runway at sunset, BrahMos skimming the sea, Akash on its triple launcher, rockets on a floodlit pad, the Vikram lander on the Moon, Gaganyaan and a satellite above Earth. The satellite tracker has a live globe. Clear coat paint, planar reflections and motion blur, all in the browser.

The vehicle's name stands in the scene behind it and is blown away when you press the big button.

To change it: edit `hangar/src`, then run `npm ci && npm run build` in `hangar`. The built files in `hangar/dist` are what the app loads.

## Interface

The saffron button at the top right opens the full-screen menu. Controls opens the sliders for the page you are on. The code is in `ui/`: `shell.js` and `shell.css` are the top bar, menu and page curtain, `deck.js` is the Tejas flight deck, `chart.js` draws every chart, and `page.css` styles the rest. `hangar/src/home.js` is the home page, and `hangar/src/landing.js` is its opening screen, where machines fly in front of the word VAJRA and the pointer tears the picture open to show a drawing and an equation. The films are in `home/dist/film`. To make them again, run `npm run film` in `hangar`, then `hangar/film/record.cjs` and `hangar/film/join.sh`. People who ask their device for less motion get instant changes instead of animations.

Type is set in Archivo by Omnibus-Type, under the SIL Open Font License (`hangar/assets/fonts/OFL.txt`). Other credits are in `ui/CREDITS.md`.

## Features

### Defence

| Platform | What You Can Do |
|----------|----------------|
| **HAL Tejas Mk1A** | Mach cone formation, sonic boom N-wave, four forces of flight, performance envelope, drag vs Mach, ISA atmosphere model, ground footprint |
| **BrahMos Missile** | Ramjet propulsion, cruise trajectory with sea-skimming terminal phase, 3 variants (Block III, ER, Hypersonic) |
| **AMCA Stealth Fighter** | RCS comparison across 6 aircraft, radar detection range calculator, angular RCS polar pattern |
| **Akash Missile** | Surface-to-air intercept with proportional navigation, kill envelope visualization |

### ISRO

| Platform | What You Can Do |
|----------|----------------|
| **Chandrayaan 3** | Earth orbit raising (7 real maneuvers), lunar orbit insertion, vis-viva velocity charts, Vikram lander powered descent |
| **Gaganyaan Re-entry** | Atmospheric re-entry, G-force profile, heat shield stagnation temperature, parachute deployment, adjustable entry angle |
| **PSLV-XL** | 4-stage launch trajectory, velocity/G-force profiles, stage separation events |
| **GSLV Mk III (LVM3)** | 3-stage heavy-lift trajectory with cryogenic upper stage |
| **Live Satellite Tracker** | Real-time Indian satellite positions (SGP4 + CelesTrak TLE), auto-refreshing world map, orbit classification, speed vs altitude plot |

### Private Space

| Platform | What You Can Do |
|----------|----------------|
| **Agnikul Cosmos (Agnibaan)** | 3D-printed Agnilet engine, 2-stage launch simulation |
| **Skyroot (Vikram-1)** | 3D-printed Raman engine, 3-stage solid+liquid launch simulation |

### Explore

| Tool | What You Can Do |
|------|----------------|
| **Compare Platforms** | Side-by-side specs and charts for any 2 of 8 platforms |
| **Satellite Orbit Visualizer** | Ground track, orbital velocity, period, Indian satellite reference orbits |
| **Mission Challenge Lab** | 5 interactive challenges: orbit insertion, re-entry survival, stealth penetration, rocket design, missile intercept |

---

## Mission Challenge Lab

Not a quiz. Not multiple choice. You set the parameters, the physics decides if your mission succeeds or fails.

| Challenge | Your Task | Physics Used |
|-----------|-----------|-------------|
| **Orbit Insertion** | Pick the right delta-v to reach a target altitude | Vis-viva equation, Hohmann transfer |
| **Re-entry Survival** | Choose the entry angle that keeps the crew alive | Sutton-Graves heating, G-force corridor |
| **Stealth Penetration** | Slip past an S-400 radar undetected | Radar equation, radar horizon |
| **Rocket Design** | Build a 2-stage rocket that reaches orbit | Tsiolkovsky equation, staging |
| **Missile Intercept** | Defend airspace against an incoming aircraft | Proportional navigation, kill geometry |

---

## Physics Models

Most charts are calculated from published equations. A few are drawn curves that show an idea, and those are marked Illustrative. The maths page in the app lists every model and its limits.

| Model | What It Does |
|-------|-------------|
| International Standard Atmosphere (ISA) | Temperature, pressure, density vs altitude |
| Mach cone geometry | Shockwave half-angle: arcsin(1/M) |
| Sonic boom N-wave | Overpressure shock profile |
| Tsiolkovsky rocket equation | Multi-stage delta-v and propellant mass |
| Tejas drag model | Estimate for a jet of this size: drag rise near Mach 1, supersonic wave drag and drag due to lift. Method from [these flight mechanics notes](https://devendra-ghate.github.io/courses/afm/notes/18-supersonic-level-flight.html) |
| Vis-viva equation | Orbital velocity at any point in an orbit |
| Keplerian orbit geometry | Elliptical transfer orbits |
| Radar equation | Detection range vs RCS (4th root scaling) |
| Proportional navigation | Missile intercept guidance law |
| Sutton-Graves heating | Re-entry stagnation point temperature |
| Satellite ground track | Orbital projection onto Earth surface |
| SGP4 orbit propagation | Real-time satellite position from TLE data |

---

## Tech Stack

| Component | Role |
|-----------|------|
| **Python** | Core language |
| **Streamlit** | Web framework + deployment |
| **Three.js** | Real-time 3D scenes |
| **Plotly** | Describes each chart in Python; `ui/chart.js` draws it |
| **NumPy** | Physics computations |
| **SGP4** | Satellite orbit propagation |

---

## Run Locally

```bash
git clone https://github.com/atharvshukladartagnan-create/vajra-aero.git
cd vajra-aero
pip install -r requirements.txt
streamlit run vajra.py
```

---

## Deploy

1. On [share.streamlit.io](https://share.streamlit.io), choose **Create app** and pick this repository.
2. Set the branch to `main` and the main file to `vajra.py`, then press **Deploy**.

After that, every push to `main` updates the live app. If it still looks old, open **Manage app** and choose **Reboot app**. The built JavaScript is in the repository, so the server needs no Node.

---

## Roadmap

- [ ] Tejas Mk1A spotting log + community map
- [ ] Mobile app (Play Store / App Store)
- [ ] More defence platforms

---

## About

Built by **Atharv Shukla**, Class 12, Amity International School Sector 46 Gurgaon.

Self-directed aerospace engineering project. No templates. No tutorials. Built from physics textbooks and ISRO mission reports.

---

<div align="center">

**If this helped you understand aerospace physics, consider giving it a star.**

[![Star this repo](https://img.shields.io/github/stars/atharvshukladartagnan-create/vajra-tejas?style=social)](https://github.com/atharvshukladartagnan-create/vajra-tejas)

</div>
