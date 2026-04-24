# ChemGuard Architecture & IoT Integration Overview

This document provides a complete top-to-bottom overview of the ChemGuard platform, its current software architecture, and a concrete, step-by-step plan to integrate real-world IoT hardware to track chemical shipments in real time.

---

## 1. Frontend Architecture

The frontend is responsible for the user interface, routing, and real-time data visualization across different user personas.

- **Framework**: Next.js 15 (App Router) with React 19.
- **Styling**: Tailwind CSS for utility-first styling, providing a modern, responsive design.
- **UI Components**: Radix UI primitives wrapped as accessible, customizable components (via `shadcn/ui`).
- **Visualizations**: `recharts` for tracking metrics over time (e.g., temperature variation charts).
- **Structure**:
  - **Admin Dashboard** (`/admin`): Oversees all logistics, fleets, user management, and system-wide alerts.
  - **Pharma Dashboard** (`/pharma`): Focuses on ordering chemicals, viewing specific shipment statuses, compliance, and receiving delivery notifications.
  - **Transport Dashboard** (`/transport`): Used by drivers and fleet managers to track real-time routes, active shipments, and environmental metrics of the cargo.

## 2. Backend & Data Architecture

The backend handles data persistence, authentication, AI functionalities, and API routes.

- **Database**: Firebase Firestore (NoSQL Document Database).
  - Centralized collections (e.g., `shipments`, `users`, `alerts`) ensuring that Admin, Pharma, and Transport apps all share a single source of truth.
  - Allows for real-time listeners so the UI updates instantly when a package's location or temperature changes.
- **AI Capabilities**: Genkit (`@genkit-ai/google-genai`) to provide intelligent features (e.g., automated risk assessments, predictive ETA generation, or compliance checks).
- **API & Server Logic**: Next.js Server Actions and Route Handlers for secure backend operations (e.g., updating database records without exposing credentials to the client).

---

## 3. Hardware Architecture (The Physical Layer)

To make ChemGuard real, you need physical tracking devices placed inside the chemical shipments or on the transport vehicles. The hardware will collect environmental data and location, then transmit it to your backend.

### What is Needed (Bill of Materials)

To build a **Minimum Viable Prototype (MVP)** tracker, you will need the following components:

#### Core Components:
1. **Microcontroller (MCU) with Cellular/Wi-Fi**: 
   - *Recommendation*: **LilyGO T-SIM7000G** (ESP32 combined with a Cellular LTE/GPS module). 
   - *Alternative*: ESP32 (if simulating over Wi-Fi) or Arduino MKR NB 1500.
2. **Power Source**: 18650 Li-Ion Battery (3.7V) securely attached to the microcontroller.

#### Sensors:
1. **Environmental Sensor**: **BME680** (Measures Temperature, Humidity, Pressure, and Volatile Organic Compounds/Gas leaks). Critical for chemical tracking.
2. **Location**: **NEO-6M GPS Module** (Note: The T-SIM7000G has GPS built-in, so you may not need a separate one).
3. **Motion/Shock Sensor**: **MPU6050** (Accelerometer & Gyroscope to detect if the chemical box was dropped, tilted, or crashed).

#### Cloud Infrastructure for IoT:
1. **Message Broker**: A cloud service to securely receive high-frequency data from devices. (e.g., standard HTTP webhooks via Firebase Cloud Functions, or an MQTT broker like HiveMQ/AWS IoT Core connected to Firebase).
2. **SIM Card**: An IoT SIM card (like Hologram.io or Twilio Super SIM) to provide cellular data to the trackers on the road.

---

## 4. Hardware Integration Step-by-Step

Here is how you bridge the physical hardware with your software:

### Step 1: Program the Microcontroller
1. Connect your sensors (BME680, MPU6050) to the ESP32 via I2C pins.
2. Write a script (using Arduino IDE or MicroPython) to read:
   - Latitude and Longitude from the GPS.
   - Temperature, Humidity, and VOCs from the BME680.
   - Acceleration/Shock from the MPU6050.
3. Construct a specific JSON payload on the device:
   ```json
   {
     "shipmentId": "SHIP-12345",
     "timestamp": "2026-04-05T12:00:00Z",
     "location": { "lat": 34.0522, "lng": -118.2437 },
     "metrics": {
       "temperature": 22.5,
       "humidity": 45,
       "shockLevel": 0.5
     }
   }
   ```

### Step 2: Establish the Communication Link
1. For development, use **HTTP POST requests** straight from the hardware to a Next.js API Route (e.g., `/api/telemetry`).
2. The tracker uses its Cellular connection to POST this JSON payload every 1 minute or whenever an anomaly is detected (e.g., temperature spikes).

### Step 3: Backend Ingestion & Processing
1. Inside your Next.js application, create the `/api/telemetry` route endpoint.
2. When the endpoint receives the IoT JSON data:
   - Validate the data.
   - Update the specific `shipmentId` document in **Firestore**.
   - Example Backend Logic:
     ```typescript
     // next.js API pseudo-code
     const docRef = doc(db, 'shipments', shipmentId);
     await updateDoc(docRef, {
       currentLocation: data.location,
       lastUpdated: data.timestamp,
       'telemetry.temperature': data.metrics.temperature
     });
     ```
3. Evaluate constraints: If `data.metrics.temperature` > `chemicalThreshold`, automatically write a new document into your `alerts` collection in Firestore.

### Step 4: Real-time UI Updates
1. Because Next.js is connected to Firestore using tools like `onSnapshot` (Firebase real-time listener) or through your data hooks (`useShipments`), the dashboards (`/transport`, `/pharma`, `/admin`) will instantly update.
2. The user sees the map pin move and the temperature chart reflect the live data without reloading the page.
3. If an alert is triggered in Step 3, a Toast notification (Radix UI) instantly appears on the driver's and admin's screens warning them of the temperature anomaly.

---

## 5. Summary to Make it "Real"

To take this from software to a functional physical product:
1. **Buy one development board** (ESP32 with GPS/Cellular + BME680 Temp Sensor).
2. **Create a hardcoded Next.js API endpoint** to receive data.
3. **Write a basic Arduino sketch** to push random or real temperature/GPS data to your Next.js API.
4. **Watch Firebase update** and see the UI automatically reflect the state of the hardware on your desk.
5. **Pack it in a box** and take it for a drive to see real-time updates on your ChemGuard dashboard.
