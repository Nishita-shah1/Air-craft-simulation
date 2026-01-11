import React, { useState } from 'react';
import { Header } from './components/Header';
import { AssetUploader } from './components/AssetUploader';
import { CountrySelector } from './components/CountrySelector';
import { SimulationDisplay } from './components/SimulationDisplay';
import { COUNTRIES } from './constants';
import { Country, SimulationState } from './types';
import {
  generateDefenseSimulation,
  ensureApiKey,
  promptForKeySelection,
} from './services/geminiService';

const App: React.FC = () => {
  const [assetBase64, setAssetBase64] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [simState, setSimState] = useState<SimulationState>({
    isGenerating: false,
    progress: 0,
    statusMessage: '',
    videoUri: null,
    error: null,
  });

  const handleAssetSelected = (base64: string) => {
    setAssetBase64(base64);
  };

  const handleGenerate = async () => {
    if (!assetBase64 || !selectedCountry) return;

    // Billing / Key Check logic
    const hasKey = await ensureApiKey();
    if (!hasKey) {
      const confirmBilling = window.confirm(
        'This simulation requires a paid Google Cloud Project API Key (Veo Model).\n\n' +
          'Click OK to select your key. You will need to enable billing on your project.\n\n' +
          'See documentation: https://ai.google.dev/gemini-api/docs/billing'
      );
      if (confirmBilling) {
        try {
          await promptForKeySelection();
          // Assuming they selected it, we proceed. In a real app we might re-verify.
        } catch (e) {
          console.error(e);
          return;
        }
      } else {
        return;
      }
    }

    setSimState((prev) => ({
      ...prev,
      isGenerating: true,
      error: null,
      videoUri: null,
    }));

    try {
      const videoUri = await generateDefenseSimulation(
        assetBase64,
        selectedCountry.name,
        selectedCountry.terrainDescription
      );
      setSimState((prev) => ({
        ...prev,
        isGenerating: false,
        videoUri: videoUri,
      }));
    } catch (error: any) {
      console.error('Simulation error:', error);
      setSimState((prev) => ({
        ...prev,
        isGenerating: false,
        error: error.message || 'Unknown tactical failure during generation.',
      }));
    }
  };

  const isReady = !!assetBase64 && !!selectedCountry && !simState.isGenerating;

  return (
    <div className="min-h-screen bg-slate-950 grid-bg text-slate-200 selection:bg-cyan-500 selection:text-white flex flex-col">
      <Header />

      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Intro / Dashboard Header */}
        <div className="border-b border-slate-800 pb-6 mb-6">
          <h2 className="text-3xl font-light text-white mb-2">
            Operation <span className="text-cyan-400 font-bold">SKYWARD</span>
          </h2>
          <p className="text-slate-400 max-w-2xl">
            Select an aerial asset and target theater to generate a predictive
            AI-powered flight simulation. Uses classified generative models for
            tactical visualization.
          </p>
        </div>

        {/* Input Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Column */}
          <div className="lg:col-span-4 space-y-6">
            <AssetUploader onAssetSelected={handleAssetSelected} />
            <CountrySelector
              countries={COUNTRIES}
              selectedCountry={selectedCountry}
              onSelect={setSelectedCountry}
            />

            <button
              onClick={handleGenerate}
              disabled={!isReady}
              className={`w-full py-4 px-6 rounded font-bold text-lg tracking-wider transition-all duration-300 flex items-center justify-center gap-2
                ${
                  isReady
                    ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(8,145,178,0.4)] border border-cyan-400'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                }`}
            >
              {simState.isGenerating ? (
                <span>PROCESSING...</span>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  INITIALIZE SIMULATION
                </>
              )}
            </button>

            <div className="text-[10px] text-slate-600 font-mono text-center">
              SECURE_KEY_REQUIRED // VEO_MODEL_3.1
            </div>
          </div>

          {/* Output Column */}
          <div className="lg:col-span-8">
            <div className="h-full flex flex-col">
              <div className="mb-2 flex justify-between items-end">
                <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span> LIVE
                  FEED PREVIEW
                </h3>
                <span className="text-xs font-mono text-cyan-500/70">
                  RES: 720P // 16:9
                </span>
              </div>
              <SimulationDisplay state={simState} />

              <div className="mt-4 grid grid-cols-3 gap-4 text-xs font-mono text-slate-500 border-t border-slate-800 pt-4">
                <div>
                  <span className="block text-slate-400">LAT/LONG</span>
                  34.0522° N, 118.2437° W
                </div>
                <div>
                  <span className="block text-slate-400">ALTITUDE</span>
                  35,000 FT
                </div>
                <div>
                  <span className="block text-slate-400">SPEED</span>
                  MACH 1.2
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-6 mt-12 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-slate-600 font-mono">
          <p>AEROGUARD DEFENSE SYSTEMS © 2025 // AUTHORIZED PERSONNEL ONLY</p>
          <p className="mt-2">POWERED BY GOOGLE DEEPLEARNING VEO 3.1</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
