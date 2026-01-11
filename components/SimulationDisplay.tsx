import React, { useState, useEffect } from 'react';
import { SimulationState } from '../types';
import { LOADING_MESSAGES } from '../constants';

interface SimulationDisplayProps {
  state: SimulationState;
}

export const SimulationDisplay: React.FC<SimulationDisplayProps> = ({
  state,
}) => {
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);

  useEffect(() => {
    if (state.isGenerating) {
      const interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [state.isGenerating]);

  return (
    <div className="bg-white border border-gray-300 shadow-sm rounded-sm h-full flex flex-col">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-bold text-gray-800 text-sm">Output Preview</h3>
      </div>

      <div className="flex-grow p-4 flex flex-col items-center justify-center min-h-[400px] bg-gray-50">
        {state.isGenerating && (
          <div className="text-center p-8 bg-white border border-gray-200 shadow-md rounded max-w-md w-full">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-slate-600 rounded-full animate-spin mb-4"></div>
              <h3 className="text-lg font-semibold text-slate-800">
                {LOADING_MESSAGES[loadingMsgIndex]}
              </h3>
              <p className="text-xs text-gray-500 mt-2">
                Please wait while the system processes your request...
              </p>
            </div>
            <div className="mt-6 w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="h-full bg-slate-600 animate-[loading_2s_ease-in-out_infinite] w-1/3"></div>
            </div>
          </div>
        )}

        {!state.isGenerating && !state.videoUri && !state.error && (
          <div className="text-center">
            <div className="bg-gray-200 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center text-gray-400">
              <svg
                className="w-10 h-10"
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
            </div>
            <h2 className="text-xl font-bold text-gray-600">
              No Data Available
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Please complete Form A-1 and Form A-2 to initialize.
            </p>
          </div>
        )}

        {!state.isGenerating && state.error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded text-center max-w-lg">
            <div className="font-bold text-lg mb-2">Error</div>
            <p className="text-sm">{state.error}</p>
            <p className="text-xs mt-2 text-red-500">
              Please contact system administrator if problem persists.
            </p>
          </div>
        )}

        {state.videoUri && !state.isGenerating && (
          <div className="w-full h-full p-1 bg-white border border-gray-300 shadow-inner">
            <video
              src={state.videoUri}
              controls
              autoPlay
              loop
              className="w-full h-full object-contain bg-black"
            />
          </div>
        )}
      </div>

      <div className="px-4 py-2 bg-gray-100 border-t border-gray-300 text-xs text-gray-500 flex justify-between">
        <span>System Status: Online</span>
        <span>Server: CLOUD-NODE-04</span>
      </div>
    </div>
  );
};
