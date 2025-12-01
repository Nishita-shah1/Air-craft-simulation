export interface Country {
  code: string;
  name: string;
  region: string;
  terrainDescription: string;
}

export interface SimulationState {
  isGenerating: boolean;
  progress: number; // 0-100
  statusMessage: string;
  videoUri: string | null;
  error: string | null;
}

export interface Asset {
  id: string;
  name: string;
  type: 'FIGHTER' | 'BOMBER' | 'DRONE' | 'TRANSPORT';
  imageBase64: string | null;
}
