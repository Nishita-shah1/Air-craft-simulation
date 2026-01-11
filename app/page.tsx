import React, { useState } from 'react';
import { AssetUploader } from '../components/AssetUploader';
import { CountrySelector } from '../components/CountrySelector';
import { SimulationDisplay } from '../components/SimulationDisplay';
import { COUNTRIES } from '../constants';
import { Country, SimulationState } from '../types';
import {
  generateDefenseSimulation,
  ensureApiKey,
  promptForKeySelection,
} from '../services/geminiService';

export default function Page() {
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
        'Notification: This service requires a Google Cloud Project API Key.\n\n' +
          'Click OK to proceed to the key selection portal.\n'
      );
      if (confirmBilling) {
        try {
          await promptForKeySelection();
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
        error:
          error.message ||
          'System encountered an error processing your request.',
      }));
    }
  };

  const isReady = !!assetBase64 && !!selectedCountry && !simState.isGenerating;

  return (
    <main className="flex-grow max-w-7xl mx-auto w-full p-4 space-y-6">
      {/* Breadcrumbs */}
      <div className="text-xs text-gray-500 mb-2">
        <span>System</span> &gt; <span>Operations</span> &gt;{' '}
        <span className="font-bold text-gray-700">New Simulation</span>
      </div>

      <div className="bg-white p-6 border border-gray-300 shadow-sm border-t-4 border-t-slate-700 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Simulation Request Portal
        </h1>
        <p className="text-sm text-gray-600">
          Welcome to the online portal for generating aerial flight dynamics
          simulations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar - Notifications / Menu */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-gray-300 shadow-sm">
            <div className="bg-slate-700 text-white px-4 py-2 text-sm font-bold">
              System Menu
            </div>
            <ul className="text-sm divide-y divide-gray-200">
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-slate-50 text-slate-700"
                >
                  Upload Guidelines
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-slate-50 text-slate-700"
                >
                  Specs Document
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-slate-50 text-slate-700"
                >
                  System Status
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-slate-50 text-slate-700"
                >
                  Admin Login
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-4 text-sm text-yellow-800 rounded-sm">
            <strong>Notice:</strong> <br />
            Ensure your browser allows pop-ups for the API Key selection window.
          </div>
        </div>

        {/* Center Content - Forms */}
        <div className="lg:col-span-9 space-y-6">
          <AssetUploader onAssetSelected={handleAssetSelected} />

          <CountrySelector
            countries={COUNTRIES}
            selectedCountry={selectedCountry}
            onSelect={setSelectedCountry}
          />

          <div className="flex justify-center py-4">
            <button
              onClick={handleGenerate}
              disabled={!isReady}
              className={`px-8 py-3 rounded-sm font-bold shadow-sm transition-colors text-sm uppercase tracking-wide
                 ${
                   isReady
                     ? 'bg-slate-700 hover:bg-slate-800 text-white border border-slate-900'
                     : 'bg-gray-300 text-gray-500 cursor-not-allowed border border-gray-400'
                 }`}
            >
              {simState.isGenerating ? 'Processing...' : 'Submit Request'}
            </button>
          </div>

          <SimulationDisplay state={simState} />
        </div>
      </div>
    </main>
  );
}
