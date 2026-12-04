# PashuFeed

A livestock management and feed support platform built to help farmers manage animal records, explore feed related services and work towards better livestock nutrition management.

## Live Links

- **Frontend:** https://pashu-feed.vercel.app
- **Backend:** https://pashufeed.onrender.com
- **API Documentation:** https://pashufeed.onrender.com/docs
- **Wokwi Simulation:** https://wokwi.com/projects/482465938777076737

## Features

- **Animal Management:** Register, view and update livestock details such as species, breed, age and weight.
- **Feed Marketplace:** A platform for farmers to explore feed listings and connect with buyers or sellers.
- **Nutrition Management:** Organise feed ingredients and work towards identifying nutritional deficiencies.
- **IoT Prototype:** ESP32 based simulation using moisture, optical and temperature sensors, with readings displayed on an ILI9341 TFT screen.

## Tech Stack

- Frontend: React, Vite, JavaScript
- Backend: Python, FastAPI
- Database: SQLite
- Hardware simulation: ESP32, Wokwi
- Deployment: Vercel and Render

## Architecture

The React frontend communicates with the FastAPI backend through REST APIs. The backend manages application data using SQLite.

The ESP32 sensor prototype currently runs separately in Wokwi. Live communication between the sensor simulation and the deployed web application is not yet implemented.

## Research Gaps and Future Work

The current version is a prototype. The following areas need further development:

1. **Nutrition accuracy:** Research reliable livestock nutrition databases, validate ingredient values and improve ration calculations with guidance from veterinary or animal nutrition professionals.

2. **Sensor integration:** Connect the ESP32 to the backend using HTTP or MQTT, store sensor readings and display live data on the website.

3. **Sensor calibration:** Test physical sensors, compare readings with reference measurements and determine reliable operating thresholds.

4. **Database improvements:** Move from SQLite to PostgreSQL for a more scalable deployment. Set up persistent storage, backups and database migrations.

5. **Security:** Improve authentication, enforce user ownership of animal records and remove demonstration only access assumptions.

6. **Ration planning:** Complete frontend integration of ration calculations, improve deficiency warnings and account for different animal requirements and feed availability.

7. **Farmer usability:** Add regional language support, improve accessibility on low end devices and test the platform with actual farmers.

## Current Limitations

- Sensor readings are simulated and are not transmitted to the website.
- Nutrition calculations are illustrative and have not been veterinary validated.
- Production database storage and security improvements are still required.
- Some ration planning and sensor workflows remain incomplete.

## Running Locally

**Backend**

```bash
cd backend
python -m venv .venv
pip install -r requirements.txt
```

Create a `backend/.env` file and add:

```env
SECRET_KEY=your_secret_key
```

Start the server:

```bash
python -m uvicorn app.main:app --reload
```

**Frontend**

From the project root, run:

```bash
npm install
npm run dev
```

## Project Goal

The aim of PashuFeed is to bring livestock records, feed discovery, nutrition planning and sensor based monitoring into one platform. Future development will focus on making these features reliable, scientifically grounded and practical for farmers.

**Repository:** https://github.com/anshhpanwar/PashuFeed

**Developed By:** 
The Big Leagues @ Culti-VIT Hackathon
