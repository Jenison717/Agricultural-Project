export type SensorType = 'temperature' | 'humidity' | 'soilMoisture' | 'light' | 'co2' | 'ph';

export type StatusSeverity = 'normal' | 'warning' | 'critical';

export interface SensorReading {
  sensorId: string;
  zoneId: string;
  sensorType: SensorType;
  name: string;
  value: number;
  unit: string;
  status: StatusSeverity;
  trend: 'up' | 'down' | 'stable';
  timestamp: string;
  minOptimal: number;
  maxOptimal: number;
}

export interface ZoneData {
  zoneId: string;
  name: string;
  temperature: number; // °C
  humidity: number; // %
  soilMoisture: number; // %
  light: number; // Lux
  co2: number; // ppm
  pH: number;
  cropHealth: 'Healthy' | 'Moderate' | 'Attention Required';
  healthScore: number; // 0-100%
  estimatedYield: number; // kg/m²
  plantsCount: number;
  status: StatusSeverity;
  lastIrrigated: string;
  ndvIndex: number;
  notes: string;
}

export interface CropGrowth {
  week: number;
  date: string;
  plantHeight: number; // cm
  leafArea: number; // cm²
  leafCount: number;
  growthRate: number; // cm/day
  healthScore: number; // %
  stage: string;
  ndvi: number;
}

export interface YieldData {
  zoneId: string;
  zoneName: string;
  actualYield: number; // kg/m²
  predictedYield: number; // kg/m²
  variance: number;
  totalZoneProduction: number; // kg
}

export interface AlertItem {
  alertId: string;
  zoneId: string;
  parameter: string;
  severity: StatusSeverity;
  message: string;
  recommendation: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface EquipmentState {
  irrigationPump: boolean;
  ventilationFan: boolean;
  ledGrowLights: boolean;
  co2Control: 'Standby' | 'Active' | 'Enriching';
  coolingSystem: boolean;
  mistingSystem: boolean;
}

export interface SystemSettings {
  farmName: string;
  location: string;
  latitude: number;
  longitude: number;
  greenhouseArea: number; // m²
  numberOfZones: number;
  cropType: string;
  cropVariety: string;
  plantsMonitored: number;
  growthStage: string;
  irrigationThreshold: number; // %
  targetMoistureMax: number; // %
  temperatureWarningThreshold: number; // °C
  lightThreshold: number; // Lux
  co2TargetPpm: number; // ppm
  phTargetMin: number;
  phTargetMax: number;
  autoIrrigation: boolean;
  autoVentilation: boolean;
  autoLighting: boolean;
  autoCo2: boolean;
  simulationActive: boolean;
  simulationSpeed: '1x' | '2x' | '5x';
}

export interface RecommendationRule {
  id: string;
  ruleNumber: number;
  condition: string;
  parameter: string;
  trigger: string;
  recommendation: string;
  severity: StatusSeverity;
  active: boolean;
  actionLabel: string;
  category: 'Irrigation' | 'Climate' | 'Lighting' | 'Crop Health' | 'Soil/Nutrition';
}

export type PageId =
  | 'dashboard'
  | 'monitoring'
  | 'map'
  | 'irrigation'
  | 'environment'
  | 'crop-growth'
  | 'yield-prediction'
  | 'expert-system'
  | 'alerts'
  | 'reports'
  | 'settings'
  | 'academic-info';
