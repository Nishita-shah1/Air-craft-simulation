import { Country } from './types';

export const COUNTRIES: Country[] = [
  {
    code: 'IN',
    name: 'India (Ladakh)',
    region: 'Asia',
    terrainDescription: 'high-altitude mountain passes and valleys',
  },
  {
    code: 'US',
    name: 'United States (Nevada)',
    region: 'North America',
    terrainDescription: 'arid desert canyons and testing grounds',
  },
  {
    code: 'CH',
    name: 'Switzerland',
    region: 'Europe',
    terrainDescription: 'snow-capped alpine peaks and deep valleys',
  },
  {
    code: 'JP',
    name: 'Japan',
    region: 'Asia',
    terrainDescription: 'coastal metropolitan areas near Mount Fuji',
  },
  {
    code: 'EG',
    name: 'Egypt',
    region: 'Africa',
    terrainDescription: 'vast desert dunes and ancient monuments',
  },
];

export const LOADING_MESSAGES = [
  'Submitting application request...',
  'Verifying asset credentials...',
  'Obtaining geospatial clearances...',
  'Processing simulation parameters...',
  'Generating visual preview...',
  'Finalizing output stream...',
];
