import {
  GoogleGenAI,
  VideoGenerationReferenceImage,
  VideoGenerationReferenceType,
} from '@google/genai';

// We don't initialize the client immediately to ensure we can capture the fresh API key
// after the user selects it via window.aistudio.

interface AIStudio {
  hasSelectedApiKey(): Promise<boolean>;
  openSelectKey(): Promise<void>;
}

function getAIStudio(): AIStudio | undefined {
  return (window as any).aistudio;
}

export const ensureApiKey = async (): Promise<boolean> => {
  const aistudio = getAIStudio();
  if (aistudio && aistudio.hasSelectedApiKey) {
    return await aistudio.hasSelectedApiKey();
  }
  return false;
};

export const promptForKeySelection = async (): Promise<void> => {
  const aistudio = getAIStudio();
  if (aistudio && aistudio.openSelectKey) {
    await aistudio.openSelectKey();
  } else {
    console.error('AI Studio key selection helper not available.');
  }
};

export const generateDefenseSimulation = async (
  imageBase64: string,
  countryName: string,
  terrainDesc: string
): Promise<string> => {
  // Always create a new instance to get the latest key from the environment/shim
  // Cast API_KEY to string to prevent 'unknown' type error
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  // Remove data URL prefix if present for the API call
  const cleanBase64 = imageBase64.replace(
    /^data:image\/(png|jpeg|jpg|webp);base64,/,
    ''
  );

  const referenceImagesPayload: VideoGenerationReferenceImage[] = [
    {
      image: {
        imageBytes: cleanBase64,
        mimeType: 'image/png', // Simplified assumption, though real app should detect
      },
      referenceType: VideoGenerationReferenceType.ASSET,
    },
  ];

  // Construct a prompt that enforces the "Government/Simulation" aesthetic
  const prompt = `Cinematic aerial footage of this aircraft flying over the ${terrainDesc} of ${countryName}. 
  The view is dynamic and high-speed. Photorealistic 4K quality, daytime, clear weather. 
  The aircraft maintains a tactical flight path.`;

  console.log('Initializing generation with prompt:', prompt);

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      referenceImages: referenceImagesPayload,
      resolution: '720p',
      aspectRatio: '16:9',
    },
  });

  // Polling loop
  while (!operation.done) {
    console.log('Simulation processing...');
    await new Promise((resolve) => setTimeout(resolve, 5000)); // Poll every 5 seconds
    // Ensure operation matches SDK expectation
    operation = await ai.operations.getVideosOperation({
      operation: operation,
    });
  }

  if (operation.error) {
    const msg =
      (operation.error as any).message || 'Simulation generation failed.';
    throw new Error(msg as string);
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) {
    throw new Error('No video URI returned from simulation.');
  }

  // Append key for playback access
  return `${videoUri}&key=${process.env.API_KEY as string}`;
};
