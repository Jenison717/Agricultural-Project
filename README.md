# AgriSense – IoT-Based Smart Greenhouse System for Precision Tomato Farming

> **Environmental Decision Support System & Precision Agriculture Prototype**

---

## 🌐 Live Application Links

- **🚀 Live Web Application (Shared Link):** [https://ais-pre-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app](https://ais-pre-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app)
- **⚡ Development Preview URL:** [https://ais-dev-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app](https://ais-dev-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app)

> 💡 **Tip for GitHub Repository:** You can add the Live URL directly to your GitHub repo's homepage by clicking the ⚙️ **"About"** gear icon on the right side of the GitHub repository page and pasting `https://ais-pre-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app` into the **"Website"** field!

---

## 📖 Project Overview

**AgriSense** is a full-featured web-based software prototype for automated greenhouse monitoring, environmental control, remote crop sensing, and AI-driven yield prediction specifically optimized for high-value tomato crops (*Solanum lycopersicum*).

Developed as an academic capstone and precision agriculture demonstration, the system bridges ground-based IoT sensor telemetry with modern data analytics and decision-support algorithms.

---

## 🎯 Academic Syllabus & Curriculum Alignment

### 📍 Unit I: Precision Farming & Remote Sensing
- **IoT Sensor Matrix:** Continuous ground-based sensing for Air Temperature, Relative Humidity, Soil Moisture, Light Intensity, Soil pH, and Daylight CO₂ Concentration.
- **GIS & GPS Spatial Mapping:** 6-Zone interactive greenhouse map ($1,000\text{ m}^2$) with coordinate tracking, status overlays, and NDVI canopy layers.
- **Yield Mapping & Variance:** Zone-by-zone harvest telemetry comparing recorded yield against baseline benchmarks.
- **Remote Sensing Simulation:** Non-destructive camera-based computer vision for chlorophyll/NDVI indexing and early stress detection.
- **Multi-Parametric Crop Modeling:** 9-variable regression model forecasting tomato fruit yield ($kg/m^2$).

### 📍 Unit II: Environment Control Systems & Expert Systems
- **Automated Actuator Loop:** Precision control of evaporative cooling wet-pads, high-pressure misting foggers, ventilation exhaust fans, supplemental LED grow lights, and micro-drip irrigation solenoids.
- **CO₂ Photosynthesis Enrichment:** Continuous NDIR monitoring and daylight dosing schedules to maximize $C_3$ photosynthetic fixation.
- **Online Plant Growth Monitoring:** 7-week phenological trajectory tracking plant height ($cm$), total leaf area ($cm^2$), and daily elongation rate.
- **Rule-Based Expert Inference Engine:** Condition-Action (IF-THEN) knowledge base generating prescriptive agronomic interventions.

---

## 🖥️ System Pages & Features

| Module | Description |
| :--- | :--- |
| **📊 Dashboard** | High-level KPI telemetry, active actuator statuses, diurnal environmental curves, and simulation presets. |
| **📡 Telemetry Feed** | Real-time ground sensor register with calibrated thresholds, operational status tags, and diurnal graphs. |
| **🗺️ Spatial Map (GIS)** | 6 microclimate zones with toggleable layers (Status, Moisture, Yield, NDVI) and localized diagnostics. |
| **💧 Drip Irrigation** | Automated soil moisture threshold triggers, water-saving diagnostics, and weekly water usage comparison. |
| **🌡️ Climate Control** | Subsystem controls for temperature, humidity fogging, artificial LED lighting, ventilation, and CO₂ dosing. |
| **🌱 Crop Growth** | Biometric measurements (height, leaf area, growth rate) and simulated optical camera viewfinder. |
| **🧠 AI Yield Prediction**| Interactive 9-variable regression engine estimating harvest production with confidence scoring. |
| **💡 Expert System** | Forward-chaining inference engine evaluating agronomic rules and generating automated recommendations. |
| **🔔 Anomaly Alerts** | Multi-level event hub (*Critical, Warning, Normal*) with action recommendations and acknowledgment workflow. |
| **📄 Analytics & Reports**| Diurnal telemetry charts, printable formal report document, and CSV export functionality. |
| **⚙️ Farm Settings** | Farm metadata registry, decision setpoints, and simulation engine controls (1x, 2x, 5x drift speed). |

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS (v4)
- **Icons:** Lucide React
- **Data Visualization:** Recharts
- **Animations:** Motion (`motion/react`)

---

## 🚀 Running Locally

To run this application on your local machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:3000` (or the port shown in your terminal).

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📝 Academic Notice

*This software application is an interactive prototype developed for academic demonstrations and decision-support simulation. All telemetry feeds and actuator operations are simulated to demonstrate precision agriculture concepts.*
