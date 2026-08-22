import React, { useState } from 'react';
import {
  BrainCircuit,
  TrendingUp,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  Cpu,
  BarChart2,
  RefreshCw,
  Gauge
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';

export const AiYieldPredictionPage: React.FC = () => {
  const {
    predictionInputs,
    setPredictionInputs,
    predictionResult,
    runYieldPrediction,
    yieldData,
    settings
  } = useGreenhouse();

  const [isCalculating, setIsCalculating] = useState(false);

  const handlePredictClick = () => {
    setIsCalculating(true);
    setTimeout(() => {
      runYieldPrediction();
      setIsCalculating(false);
    }, 400);
  };

  const handleInputChange = (key: keyof typeof predictionInputs, value: number) => {
    setPredictionInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleResetDefaults = () => {
    setPredictionInputs({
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
    runYieldPrediction({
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
  };

  return (
    <div className="space-y-6" id="ai-yield-prediction-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <BrainCircuit className="w-3.5 h-3.5" /> Unit I & II • Crop Production Modeling & AI Forecasting
            </span>
            <span className="text-xs text-slate-400 font-mono">Ensemble Regression</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            AI Tomato Yield Prediction & Harvest Estimation
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Multi-parametric yield modeling fusing environmental telemetry, root-zone edaphics, and canopy phenology.
          </p>
        </div>

        <button
          onClick={handleResetDefaults}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors self-start lg:self-auto"
        >
          Reset Default Telemetry
        </button>
      </div>

      {/* Mandatory Disclaimer Banner */}
      <div className="p-4 bg-amber-950/30 border border-amber-800/40 rounded-xl text-xs text-amber-200 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300">Demo AI Prediction – Model not trained on real farm data:</strong> This calculation simulates machine-learning regression for academic prototype purposes. In a commercial precision agriculture deployment, models would be trained on historical multi-season agronomic datasets using algorithms like <strong>Linear Regression, Decision Tree Regressor, Random Forest Ensemble, or Artificial Neural Networks (ANN)</strong>.
        </div>
      </div>

      {/* 9 Interactive Inputs Form & Real-Time Prediction Output */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: 9 Configurable Input Parameters */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>Multi-Parametric Feature Inputs (9 Model Variables)</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">Adjust values to recalculate</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {/* Input 1: Temperature */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>1. Temperature (°C)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.temperature}°C</span>
              </div>
              <input
                type="range"
                min="18"
                max="35"
                step="0.5"
                value={predictionInputs.temperature}
                onChange={e => handleInputChange('temperature', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-rose-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 24 – 28°C</div>
            </div>

            {/* Input 2: Humidity */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>2. Humidity (%)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.humidity}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="90"
                step="1"
                value={predictionInputs.humidity}
                onChange={e => handleInputChange('humidity', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-sky-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 60 – 75%</div>
            </div>

            {/* Input 3: Soil Moisture */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>3. Soil Moisture (%)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.soilMoisture}%</span>
              </div>
              <input
                type="range"
                min="25"
                max="85"
                step="1"
                value={predictionInputs.soilMoisture}
                onChange={e => handleInputChange('soilMoisture', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 55 – 65%</div>
            </div>

            {/* Input 4: Light Intensity */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>4. Light (Lux)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.lightIntensity.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="35000"
                step="500"
                value={predictionInputs.lightIntensity}
                onChange={e => handleInputChange('lightIntensity', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 18k – 30k Lux</div>
            </div>

            {/* Input 5: CO2 */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>5. CO₂ Level (ppm)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.co2Level} ppm</span>
              </div>
              <input
                type="range"
                min="350"
                max="1200"
                step="25"
                value={predictionInputs.co2Level}
                onChange={e => handleInputChange('co2Level', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-teal-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 600 – 900 ppm</div>
            </div>

            {/* Input 6: Soil pH */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>6. Soil pH</span>
                <span className="font-bold text-white font-mono">{predictionInputs.soilPh}</span>
              </div>
              <input
                type="range"
                min="5.0"
                max="8.0"
                step="0.1"
                value={predictionInputs.soilPh}
                onChange={e => handleInputChange('soilPh', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Opt: 6.2 – 6.6</div>
            </div>

            {/* Input 7: Plant Height */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>7. Plant Height (cm)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.plantHeight} cm</span>
              </div>
              <input
                type="range"
                min="50"
                max="180"
                step="2.5"
                value={predictionInputs.plantHeight}
                onChange={e => handleInputChange('plantHeight', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Flowering: 110 – 140 cm</div>
            </div>

            {/* Input 8: Leaf Area */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>8. Leaf Area (cm²)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.leafArea} cm²</span>
              </div>
              <input
                type="range"
                min="500"
                max="3000"
                step="50"
                value={predictionInputs.leafArea}
                onChange={e => handleInputChange('leafArea', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-teal-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Canopy: 1500 – 2200 cm²</div>
            </div>

            {/* Input 9: Previous Season Yield */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>9. Prev Yield (kg/m²)</span>
                <span className="font-bold text-white font-mono">{predictionInputs.previousYield} kg/m²</span>
              </div>
              <input
                type="range"
                min="2.5"
                max="6.0"
                step="0.1"
                value={predictionInputs.previousYield}
                onChange={e => handleInputChange('previousYield', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
              />
              <div className="text-[10px] text-slate-500 mt-1">Baseline: 4.0 – 4.5 kg/m²</div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handlePredictClick}
              className="px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/60 transition-all flex items-center gap-2 cursor-pointer"
              id="predict-yield-btn"
            >
              <BrainCircuit className={`w-4 h-4 ${isCalculating ? 'animate-spin' : ''}`} />
              <span>{isCalculating ? 'Running Model...' : 'Predict Yield (Run AI Model)'}</span>
            </button>
          </div>
        </div>

        {/* Right: Predicted Yield Output Card */}
        <div className="bg-gradient-to-br from-emerald-950/40 via-slate-900 to-teal-950/40 border-2 border-emerald-500/40 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>AI Prediction Result</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                {predictionResult.confidenceScore}% Confidence
              </span>
            </div>

            {/* Large Predicted Yield Output */}
            <div className="text-center p-4 bg-slate-950/80 rounded-xl border border-emerald-800/40 shadow-inner">
              <div className="text-xs text-slate-400 font-medium">Estimated Predicted Yield</div>
              <div className="text-4xl lg:text-5xl font-black text-emerald-300 font-mono tracking-tight my-1">
                {predictionResult.predictedYield}{' '}
                <span className="text-base font-sans font-bold text-emerald-400">kg/m²</span>
              </div>
              <div className="text-xs font-semibold text-slate-300">
                Total Est. Production:{' '}
                <span className="text-amber-400 font-mono font-bold text-sm">
                  {predictionResult.totalProductionKg.toLocaleString()} kg
                </span>{' '}
                <span className="text-[11px] text-slate-400">({settings.greenhouseArea} m²)</span>
              </div>
            </div>

            {/* Environmental Limiting Factor Analysis */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1.5">
              <div className="text-slate-400 font-semibold flex items-center justify-between">
                <span>Limiting Factor:</span>
                <span className="font-mono text-amber-300 text-[11px]">{predictionResult.limitingFactor}</span>
              </div>
              <div className="text-[11px] text-slate-300 leading-snug">
                {predictionResult.recommendations[0]}
              </div>
            </div>

            {/* Multi-Factor Optimization Response Bars */}
            <div className="space-y-1.5 text-[11px]">
              <div className="text-slate-400 font-semibold mb-1">Model Factor Weights:</div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Thermal Factor:</span>
                <span className="font-mono text-white font-bold">{predictionResult.optimalComparison.tempFactor}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Soil Moisture Factor:</span>
                <span className="font-mono text-white font-bold">{predictionResult.optimalComparison.moistureFactor}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Light / PAR Factor:</span>
                <span className="font-mono text-white font-bold">{predictionResult.optimalComparison.lightFactor}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">CO₂ Enrichment Factor:</span>
                <span className="font-mono text-white font-bold">{predictionResult.optimalComparison.co2Factor}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actual vs Predicted Yield Chart & Machine Learning Model Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Actual vs Predicted Comparison Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-emerald-400" />
                <span>Zone-by-Zone Recorded vs AI Predicted Yield (kg/m²)</span>
              </h3>
              <p className="text-xs text-slate-400">
                Validation across 6 greenhouse microclimate zones to evaluate model error and variance.
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="zoneId" stroke="#64748b" fontSize={11} tickLine={false} tickFormatter={(v) => v.replace('ZONE-', 'Zone ')} />
                <YAxis domain={[0, 6]} stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  formatter={(val: number) => [`${val} kg/m²`]}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey="actualYield" name="Actual / Recorded Yield (kg/m²)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="predictedYield" name="AI Predicted Model (kg/m²)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic ML Algorithms Comparison Panel */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>AI / ML Modeling Approaches</span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <div className="font-bold text-emerald-300">1. Multiple Linear Regression</div>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Evaluates linear correlation: $Y = \beta_0 + \beta_1(Temp) + \beta_2(Moist) + \dots + \epsilon$. Good baseline for parametric sensitivity.
              </p>
            </div>

            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <div className="font-bold text-sky-300">2. Decision Tree Regressor</div>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Splits non-linear agronomic thresholds (e.g. soil moisture &lt; 45% causes abrupt blossom drop).
              </p>
            </div>

            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <div className="font-bold text-amber-300">3. Random Forest Ensemble (Recommended)</div>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Combines multiple bootstrapped decision trees to reduce variance ($R^2 \approx 0.93$ on simulated tomato crop data).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
