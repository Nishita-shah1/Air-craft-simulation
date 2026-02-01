import React, { useRef, useState, useId } from 'react';

interface AssetUploaderProps {
  onAssetSelected: (base64: string) => void;
}

export const AssetUploader: React.FC<AssetUploaderProps> = ({ onAssetSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputId = useId();
  const helperId = useId();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onAssetSelected(result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white border border-gray-300 shadow-sm rounded-sm mb-6">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-sm">Step 1: Upload Asset Details</h3>
        <span className="text-xs text-gray-500 font-mono">FORM A-1</span>
      </div>
      
      <div className="p-6">
        <div className="mb-4 text-sm text-gray-600">
          <p>Please upload a clear image of the aircraft for simulation processing. Allowed formats: JPG, PNG.</p>
          <p className="text-xs text-red-600 mt-1">* Mandatory Field</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Preview Area */}
            <div className="w-full md:w-48 h-32 border border-gray-300 bg-gray-50 flex items-center justify-center p-1">
                {preview ? (
                    <img src={preview} alt="Selected Asset" className="max-w-full max-h-full object-contain" />
                ) : (
                    <span className="text-xs text-gray-400 text-center">No Image Selected<br/>(Preview)</span>
                )}
            </div>

            {/* Input Area */}
            <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                    <label htmlFor={inputId} className="text-sm font-semibold text-gray-700 min-w-[100px]">Select File:</label>
                    <input 
                        id={inputId}
                        type="file" 
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleFileChange}
                        aria-describedby={helperId}
                        className="block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-sm file:border-0
                        file:text-sm file:font-semibold
                        file:bg-slate-50 file:text-slate-700
                        hover:file:bg-slate-100 border border-gray-300 rounded-sm cursor-pointer"
                    />
                </div>
                <div id={helperId} className="text-xs text-gray-500">
                    <p>Maximum file size: 5 MB.</p>
                    <p>Ensure the aircraft is centered in the frame.</p>
                </div>
                
                {preview && (
                     <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-1 text-xs inline-block rounded-sm">
                         ✓ Document Loaded Successfully
                     </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};