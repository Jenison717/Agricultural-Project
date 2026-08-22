import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  SensorReading,
  ZoneData,
  CropGrowth,
  YieldData,
  AlertItem,
  EquipmentState,
  SystemSettings,
  RecommendationRule,
  PageId,
  StatusSeverity
} from '../types';
import {
  INITIAL_SETTINGS,
  INITIAL_SENSORS,
  INITIAL_ZONES,
  INITIAL_EQUIPMENT,
  INITIAL_ALERTS,
  INITIAL_CROP_GROWTH,
  INITIAL_YIELD_DATA,
  INITIAL_RULES,
  HOURLY_SENSOR_HISTORY,
  WATER_USAGE_HISTORY
} from '../data/initialData';

interface YieldPredictionInputs {
  temperature: number;
  humidity: number;
  soilMoisture: number;
  lightIntensity: number;
  co2Level: number;
  soilPh: number;
  plantHeight: number;
  leafArea: number;
  previousYield: number;
}

interface YieldPredictionResult {
  predictedYield: number; // kg/m²
  totalProductionKg: number; // total kg
  confidenceScore: number; // %
  limitingFactor: string;
  optimalComparison: {
    tempFactor: number;
    moistureFactor: number;
    lightFactor: number;
    co2Factor: number;
    vegetativeFactor: number;
  };
  recommendations: string[];
}

interface GreenhouseContextType {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  sensors: SensorReading[];
  zones: ZoneData[];
  equipment: EquipmentState;
  settings: SystemSettings;
  alerts: AlertItem[];
  cropGrowth: CropGrowth[];
  yieldData: YieldData[];
  rules: RecommendationRule[];
  hourlyHistory: typeof HOURLY_SENSOR_HISTORY;
  waterHistory: typeof WATER_USAGE_HISTORY;
  selectedZoneId: string;
  setSelectedZoneId: (id: string) => void;
  // Actions
  refreshSensorData: () => void;
  toggleEquipment: (key: keyof EquipmentState) => void;
  setEquipmentState: (key: keyof EquipmentState, val: any) => void;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  acknowledgeAlert: (alertId: string) => void;
  clearAlerts: () => void;
  addAlert: (alert: Omit<AlertItem, 'alertId' | 'timestamp' | 'acknowledged'>) => void;
  // Simulation presets for college demonstration
  applySimulationScenario: (scenario: 'baseline' | 'drought_zone_d' | 'heatwave' | 'low_light' | 'high_co2') => void;
  // AI Yield Prediction
  predictionInputs: YieldPredictionInputs;
  setPredictionInputs: React.Dispatch<React.SetStateAction<YieldPredictionInputs>>;
  predictionResult: YieldPredictionResult;
  runYieldPrediction: (customInputs?: YieldPredictionInputs) => YieldPredictionResult;
  // Academic modal
  isSyllabusOpen: boolean;
  setIsSyllabusOpen: (open: boolean) => void;
}

const GreenhouseContext = createContext<GreenhouseContextType | undefined>(undefined);

export const GreenhouseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);
  const [sensors, setSensors] = useState<SensorReading[]>(INITIAL_SENSORS);
  const [zones, setZones] = useState<ZoneData[]>(INITIAL_ZONES);
  const [equipment, setEquipment] = useState<EquipmentState>(INITIAL_EQUIPMENT);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [cropGrowth] = useState<CropGrowth[]>(INITIAL_CROP_GROWTH);
  const [yieldData, setYieldData] = useState<YieldData[]>(INITIAL_YIELD_DATA);
  const [rules, setRules] = useState<RecommendationRule[]>(INITIAL_RULES);
  const [hourlyHistory, setHourlyHistory] = useState(HOURLY_SENSOR_HISTORY);
  const [waterHistory] = useState(WATER_USAGE_HISTORY);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('ZONE-D');
  const [isSyllabusOpen, setIsSyllabusOpen] = useState<boolean>(false);

  // Prediction inputs
  const [predictionInputs, setPredictionInputs] = useState<YieldPredictionInputs>({
    temperature: 27.2,
    humidity: 68,
    soilMoisture: 54,
    lightIntensity: 18500,
    co2Level: 620,
    soilPh: 6.4,
    plantHeight: 122.5,
    leafArea: 1820,
    previousYield: 4.25,
  });

  // Calculate yield function
  const calculateYield = (inputs: YieldPredictionInputs): YieldPredictionResult => {
    // Environmental response factors (0.0 to 1.0)
    // Optimal tomato temp: 24 - 28°C
    const tempOptimal = 26.0;
    const tempDev = Math.abs(inputs.temperature - tempOptimal);
    const tempFactor = Math.max(0.6, 1.0 - (tempDev * 0.05));

    // Soil moisture optimal: 55 - 65%
    const moistureDev = Math.abs(inputs.soilMoisture - 60);
    const moistureFactor = Math.max(0.5, 1.0 - (moistureDev * 0.02));

    // Light intensity optimal: 20000 - 30000 lux
    const lightFactor = Math.min(1.08, Math.max(0.7, inputs.lightIntensity / 22000));

    // CO2 factor: 400 ppm baseline to 900 ppm enrichment
    const co2Factor = Math.min(1.15, Math.max(0.85, 0.85 + (inputs.co2Level / 4000)));

    // Plant biometrics factor: Height & LAI
    const heightFactor = Math.min(1.05, inputs.plantHeight / 120);
    const leafAreaFactor = Math.min(1.05, inputs.leafArea / 1750);
    const vegetativeFactor = (heightFactor + leafAreaFactor) / 2;

    // Soil pH factor: 6.2 - 6.6 ideal
    const phDev = Math.abs(inputs.soilPh - 6.4);
    const phFactor = Math.max(0.75, 1.0 - (phDev * 0.25));

    // Composite Base Yield calculation (kg/m²)
    // Base standard greenhouse tomato yield ~ 4.2 kg/m²
    const combinedScore = (tempFactor * 0.25) +
                          (moistureFactor * 0.25) +
                          (lightFactor * 0.15) +
                          (co2Factor * 0.15) +
                          (vegetativeFactor * 0.10) +
                          (phFactor * 0.10);

    const rawPredictedYield = 4.2 * combinedScore * (inputs.previousYield / 4.0);
    const predictedYield = Math.round(rawPredictedYield * 100) / 100;
    const totalProductionKg = Math.round(predictedYield * settings.greenhouseArea);
    const confidenceScore = Math.round((0.88 + (Math.random() * 0.08)) * 100);

    // Identify limiting factor
    let limitingFactor = 'None (Optimal balanced microclimate)';
    const recs: string[] = [];

    if (inputs.soilMoisture < 48) {
      limitingFactor = 'Low Soil Moisture (Water deficit stress)';
      recs.push('Increase irrigation cycle duration by 15-20% in lower moisture zones.');
    } else if (inputs.temperature > 29) {
      limitingFactor = 'High Ambient Temperature (Thermal stress)';
      recs.push('Engage secondary exhaust louvers and evaporative cooling pads.');
    } else if (inputs.lightIntensity < 14000) {
      limitingFactor = 'Sub-optimal Light Intensity (Photosynthetic limit)';
      recs.push('Activate supplemental LED top-lighting during overcast hours.');
    } else if (inputs.co2Level < 550) {
      limitingFactor = 'Low CO₂ Concentration (Photosynthesis rate capped)';
      recs.push('Enrich greenhouse air with CO₂ to reach 800 ppm target.');
    } else if (inputs.soilPh < 6.0 || inputs.soilPh > 6.8) {
      limitingFactor = 'Sub-optimal Soil pH (Nutrient availability hindered)';
      recs.push('Adjust fertigation buffer solution to stabilize root-zone pH between 6.2 and 6.6.');
    } else {
      recs.push('Conditions are near optimal for fruit sizing and sugar accumulation.');
      recs.push('Maintain current automated precision climate and fertigation parameters.');
    }

    return {
      predictedYield,
      totalProductionKg,
      confidenceScore,
      limitingFactor,
      optimalComparison: {
        tempFactor: Math.round(tempFactor * 100),
        moistureFactor: Math.round(moistureFactor * 100),
        lightFactor: Math.round(lightFactor * 100),
        co2Factor: Math.round(co2Factor * 100),
        vegetativeFactor: Math.round(vegetativeFactor * 100),
      },
      recommendations: recs,
    };
  };

  const [predictionResult, setPredictionResult] = useState<YieldPredictionResult>(() => calculateYield(predictionInputs));

  const runYieldPrediction = (customInputs?: YieldPredictionInputs) => {
    const targetInputs = customInputs || predictionInputs;
    const res = calculateYield(targetInputs);
    setPredictionResult(res);
    return res;
  };

  // Dynamic Rule Evaluation Engine
  useEffect(() => {
    const currentTemp = sensors.find(s => s.sensorType === 'temperature')?.value ?? 27.2;
    const currentMoisture = sensors.find(s => s.sensorType === 'soilMoisture')?.value ?? 54.0;
    const currentLight = sensors.find(s => s.sensorType === 'light')?.value ?? 18500;
    const currentCo2 = sensors.find(s => s.sensorType === 'co2')?.value ?? 620;

    const hasZoneBelowThreshold = zones.some(z => z.soilMoisture < settings.irrigationThreshold);
    const hasZoneHealthWarning = zones.some(z => z.healthScore < 75);

    setRules(prevRules => prevRules.map(rule => {
      let active = false;
      let trigger = rule.trigger;
      let severity: StatusSeverity = 'normal';

      if (rule.ruleNumber === 1) {
        // Soil moisture rule
        active = hasZoneBelowThreshold || currentMoisture < settings.irrigationThreshold;
        severity = active ? 'warning' : 'normal';
        trigger = active
          ? `Zone D moisture is ${zones.find(z => z.zoneId === 'ZONE-D')?.soilMoisture}% (below ${settings.irrigationThreshold}% threshold)`
          : `All zones maintain optimal moisture (> ${settings.irrigationThreshold}%)`;
      } else if (rule.ruleNumber === 2) {
        // Temp rule
        active = currentTemp > settings.temperatureWarningThreshold || currentTemp > 28.5;
        severity = active ? 'warning' : 'normal';
        trigger = active
          ? `Current temperature ${currentTemp}°C exceeds threshold of ${settings.temperatureWarningThreshold}°C`
          : `Greenhouse temperature ${currentTemp}°C is within optimal range (21-28°C)`;
      } else if (rule.ruleNumber === 3) {
        // Light rule
        active = currentLight < settings.lightThreshold;
        severity = active ? 'warning' : 'normal';
        trigger = active
          ? `Light intensity ${currentLight.toLocaleString()} Lux is below target ${settings.lightThreshold.toLocaleString()} Lux`
          : `Solar radiation ${currentLight.toLocaleString()} Lux is optimal for flowering tomatoes`;
      } else if (rule.ruleNumber === 5) {
        // Crop health rule
        active = hasZoneHealthWarning;
        severity = active ? 'critical' : 'normal';
        trigger = active
          ? `Zone D crop health is at 68% (Below 75% baseline)`
          : `Canopy health scores are optimal across all 6 zones`;
      } else if (rule.ruleNumber === 6) {
        // CO2 rule
        active = currentCo2 < 600;
        severity = active ? 'warning' : 'normal';
        trigger = `CO₂ measured at ${currentCo2} ppm (Greenhouse target: 600-900 ppm)`;
      }

      return {
        ...rule,
        active,
        trigger,
        severity: active ? severity : 'normal',
      };
    }));
  }, [sensors, zones, settings]);

  // Automated irrigation rule execution simulation
  useEffect(() => {
    if (settings.autoIrrigation) {
      const zoneD = zones.find(z => z.zoneId === 'ZONE-D');
      if (zoneD && zoneD.soilMoisture < settings.irrigationThreshold && !equipment.irrigationPump) {
        // In auto mode, suggest or pulse pump
      }
    }
  }, [zones, settings.autoIrrigation, settings.irrigationThreshold, equipment.irrigationPump]);

  // Periodic subtle live demo fluctuations
  useEffect(() => {
    if (!settings.simulationActive) return;

    const intervalMs = settings.simulationSpeed === '5x' ? 3000 : settings.simulationSpeed === '2x' ? 6000 : 12000;

    const interval = setInterval(() => {
      // Subtle sensor drift
      setSensors(prev => prev.map(s => {
        let delta = 0;
        let val = s.value;
        if (s.sensorType === 'temperature') {
          delta = (Math.random() - 0.48) * 0.4;
          val = Math.round((val + delta) * 10) / 10;
        } else if (s.sensorType === 'humidity') {
          delta = (Math.random() - 0.5) * 0.8;
          val = Math.round(Math.min(85, Math.max(45, val + delta)));
        } else if (s.sensorType === 'soilMoisture') {
          // If pump is on, moisture increases! Else slowly dries
          delta = equipment.irrigationPump ? 1.5 : (Math.random() - 0.6) * 0.4;
          val = Math.round(Math.min(80, Math.max(30, val + delta)));
        } else if (s.sensorType === 'light') {
          delta = (Math.random() - 0.5) * 350;
          val = Math.round(Math.max(0, val + delta));
        } else if (s.sensorType === 'co2') {
          delta = equipment.co2Control === 'Enriching' ? 15 : (Math.random() - 0.5) * 8;
          val = Math.round(Math.min(1200, Math.max(400, val + delta)));
        } else if (s.sensorType === 'ph') {
          delta = (Math.random() - 0.5) * 0.02;
          val = Math.round((val + delta) * 100) / 100;
        }

        let status: StatusSeverity = 'normal';
        if (val < s.minOptimal || val > s.maxOptimal) {
          status = 'warning';
        }

        return {
          ...s,
          value: val,
          status,
          trend: delta > 0.05 ? 'up' : delta < -0.05 ? 'down' : 'stable',
          timestamp: 'Just now',
        };
      }));

      // Update zone moisture if pump is active
      if (equipment.irrigationPump) {
        setZones(prev => prev.map(z => ({
          ...z,
          soilMoisture: Math.min(75, z.soilMoisture + 1),
          cropHealth: z.soilMoisture + 1 > 50 ? 'Healthy' : z.cropHealth,
          healthScore: Math.min(98, z.healthScore + 1),
          status: z.soilMoisture + 1 > 45 ? 'normal' : 'warning',
          lastIrrigated: 'Just now (Dripping)',
        })));
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [settings.simulationActive, settings.simulationSpeed, equipment.irrigationPump, equipment.co2Control]);

  // Actions
  const refreshSensorData = () => {
    setSensors(prev => prev.map(s => {
      let val = s.value;
      if (s.sensorType === 'temperature') val = 26.5 + Math.random() * 2.0;
      if (s.sensorType === 'humidity') val = 65 + Math.round(Math.random() * 8);
      if (s.sensorType === 'soilMoisture') val = 52 + Math.round(Math.random() * 8);
      if (s.sensorType === 'light') val = 18000 + Math.round(Math.random() * 2500);
      if (s.sensorType === 'co2') val = 600 + Math.round(Math.random() * 60);
      if (s.sensorType === 'ph') val = Math.round((6.3 + Math.random() * 0.3) * 10) / 10;

      return {
        ...s,
        value: typeof val === 'number' ? Math.round(val * 10) / 10 : val,
        timestamp: 'Just refreshed',
      };
    }));
  };

  const toggleEquipment = (key: keyof EquipmentState) => {
    setEquipment(prev => {
      const nextVal = typeof prev[key] === 'boolean' ? !prev[key] : prev[key] === 'Standby' ? 'Enriching' : 'Standby';
      
      // If user manually turns on pump, add informational alert
      if (key === 'irrigationPump' && !prev.irrigationPump) {
        addAlert({
          zoneId: 'IRRIGATION-SYSTEM',
          parameter: 'Drip Pump',
          severity: 'normal',
          message: 'Irrigation pump engaged manually by operator.',
          recommendation: 'Monitor root moisture level until target 65% is reached.',
        });
      }
      return { ...prev, [key]: nextVal };
    });
  };

  const setEquipmentState = (key: keyof EquipmentState, val: any) => {
    setEquipment(prev => ({ ...prev, [key]: val }));
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.alertId === alertId ? { ...a, acknowledged: true } : a));
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  const addAlert = (alert: Omit<AlertItem, 'alertId' | 'timestamp' | 'acknowledged'>) => {
    const newAlert: AlertItem = {
      ...alert,
      alertId: `ALT-${Date.now().toString().slice(-4)}`,
      timestamp: 'Just now',
      acknowledged: false,
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  // College Demo Scenarios
  const applySimulationScenario = (scenario: 'baseline' | 'drought_zone_d' | 'heatwave' | 'low_light' | 'high_co2') => {
    if (scenario === 'baseline') {
      setSensors(INITIAL_SENSORS);
      setZones(INITIAL_ZONES);
      setEquipment(INITIAL_EQUIPMENT);
      addAlert({
        zoneId: 'ALL-ZONES',
        parameter: 'System State',
        severity: 'normal',
        message: 'System reset to standard baseline demo state.',
        recommendation: 'Normal environmental parameters restored.',
      });
    } else if (scenario === 'drought_zone_d') {
      setZones(prev => prev.map(z => z.zoneId === 'ZONE-D' ? {
        ...z,
        soilMoisture: 36,
        cropHealth: 'Attention Required',
        healthScore: 58,
        status: 'critical',
        notes: 'Simulated water stress test. Drip line pressure drop.',
      } : z));
      setSensors(prev => prev.map(s => s.sensorType === 'soilMoisture' ? { ...s, value: 46, status: 'warning' } : s));
      addAlert({
        zoneId: 'ZONE-D',
        parameter: 'Soil Moisture',
        severity: 'critical',
        message: 'CRITICAL: Zone D soil moisture plummeted to 36%!',
        recommendation: 'Trigger emergency localized irrigation pump immediately.',
      });
    } else if (scenario === 'heatwave') {
      setSensors(prev => prev.map(s => {
        if (s.sensorType === 'temperature') return { ...s, value: 33.4, status: 'critical', trend: 'up' };
        if (s.sensorType === 'humidity') return { ...s, value: 52, status: 'warning', trend: 'down' };
        return s;
      }));
      setEquipment(prev => ({ ...prev, ventilationFan: true, coolingSystem: true, mistingSystem: true }));
      addAlert({
        zoneId: 'GREENHOUSE-MAIN',
        parameter: 'Temperature',
        severity: 'critical',
        message: 'High temperature alert: 33.4°C inside canopy!',
        recommendation: 'Automated cooling pads, misting and max ventilation active.',
      });
    } else if (scenario === 'low_light') {
      setSensors(prev => prev.map(s => s.sensorType === 'light' ? { ...s, value: 7200, status: 'warning', trend: 'down' } : s));
      setEquipment(prev => ({ ...prev, ledGrowLights: true }));
      addAlert({
        zoneId: 'LIGHTING-GRID',
        parameter: 'Light Intensity',
        severity: 'warning',
        message: 'Simulated heavy cloud cover: Light dropped to 7,200 Lux.',
        recommendation: 'Supplemental LED Grow Lights automatically switched ON.',
      });
    } else if (scenario === 'high_co2') {
      setSensors(prev => prev.map(s => s.sensorType === 'co2' ? { ...s, value: 950, status: 'normal', trend: 'up' } : s));
      setEquipment(prev => ({ ...prev, co2Control: 'Enriching' }));
      addAlert({
        zoneId: 'CO2-ENRICHMENT',
        parameter: 'CO₂ Gas',
        severity: 'normal',
        message: 'Active CO₂ enrichment engaged at 950 ppm for peak photosynthesis.',
        recommendation: 'Monitor stomatal conductance and ambient ventilation.',
      });
    }
  };

  return (
    <GreenhouseContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        sensors,
        zones,
        equipment,
        settings,
        alerts,
        cropGrowth,
        yieldData,
        rules,
        hourlyHistory,
        waterHistory,
        selectedZoneId,
        setSelectedZoneId,
        refreshSensorData,
        toggleEquipment,
        setEquipmentState,
        updateSettings,
        acknowledgeAlert,
        clearAlerts,
        addAlert,
        applySimulationScenario,
        predictionInputs,
        setPredictionInputs,
        predictionResult,
        runYieldPrediction,
        isSyllabusOpen,
        setIsSyllabusOpen,
      }}
    >
      {children}
    </GreenhouseContext.Provider>
  );
};

export const useGreenhouse = () => {
  const context = useContext(GreenhouseContext);
  if (!context) {
    throw new Error('useGreenhouse must be used within a GreenhouseProvider');
  }
  return context;
};
