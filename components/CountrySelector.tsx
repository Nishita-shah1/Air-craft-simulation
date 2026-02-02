import React from 'react';
import { Country } from '../types';

interface CountrySelectorProps {
  countries: Country[];
  selectedCountry: Country | null;
  onSelect: (country: Country) => void;
}

export const CountrySelector: React.FC<CountrySelectorProps> = ({ countries, selectedCountry, onSelect }) => {
  return (
    <div className="bg-white border border-gray-300 shadow-sm rounded-sm h-full">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-sm">Step 2: Select Territory</h3>
        <span className="text-xs text-gray-500 font-mono">FORM A-2</span>
      </div>
      
      <div className="p-0">
        <div className="text-sm text-gray-600 p-4 border-b border-gray-100">
            Select the designated testing ground for the simulation from the list below:
        </div>
        
        <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                <tr>
                    <th className="px-6 py-3 font-semibold">Select</th>
                    <th className="px-6 py-3 font-semibold">Region / Country</th>
                    <th className="px-6 py-3 font-semibold">Topography Details</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
                {countries.map((country) => {
                    const isSelected = selectedCountry?.code === country.code;
                    return (
                        <tr 
                            key={country.code} 
                            onClick={() => onSelect(country)}
                            className={`cursor-pointer hover:bg-slate-50 transition-colors ${isSelected ? 'bg-slate-100' : ''}`}
                        >
                            <td className="px-6 py-4">
                                <input 
                                    type="radio" 
                                    name="country-selection"
                                    checked={isSelected} 
                                    onChange={() => onSelect(country)}
                                    aria-labelledby={`country-name-${country.code}`}
                                    aria-describedby={`country-desc-${country.code}`}
                                    className="h-4 w-4 text-slate-600 border-gray-300 focus:ring-slate-500"
                                />
                            </td>
                            <td
                                id={`country-name-${country.code}`}
                                className="px-6 py-4 font-medium text-gray-900"
                            >
                                {country.name}
                            </td>
                            <td
                                id={`country-desc-${country.code}`}
                                className="px-6 py-4 text-gray-500"
                            >
                                {country.terrainDescription}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
      </div>
      <div className="bg-gray-50 p-3 text-xs text-gray-500 border-t border-gray-200 text-center">
        Note: Selection is binding for the current session.
      </div>
    </div>
  );
};