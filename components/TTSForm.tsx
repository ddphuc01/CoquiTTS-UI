import React from 'react';
import type { VoiceOption, SpeechSettings } from '../types';

interface TTSFormProps {
  voiceOptions: VoiceOption[];
  selectedVoice: VoiceOption;
  setSelectedVoice: (voice: VoiceOption) => void;
  speechSettings: SpeechSettings;
  setSpeechSettings: (settings: SpeechSettings) => void;
  isLoading: boolean;
  onSubmit: () => void;
  isSubmitDisabled: boolean;
}

const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const TTSForm: React.FC<TTSFormProps> = ({
  voiceOptions,
  selectedVoice,
  setSelectedVoice,
  speechSettings,
  setSpeechSettings,
  isLoading,
  onSubmit,
  isSubmitDisabled,
}) => {

  const handleSettingChange = (key: keyof SpeechSettings, value: number) => {
    setSpeechSettings({ ...speechSettings, [key]: value });
  };
  
  const handleVoiceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const voice = voiceOptions.find(v => v.id === event.target.value);
    if (voice) {
      setSelectedVoice(voice);
    }
  };
  
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="mt-6 space-y-6">
        <div className="mb-8">
            <button
            type="submit"
            disabled={isLoading || isSubmitDisabled}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
            >
            {isLoading ? <LoadingSpinner /> : null}
            {isLoading ? 'Đang tạo âm thanh...' : 'Tạo giọng đọc'}
            </button>
        </div>
      <div>
        <label htmlFor="voice-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Giọng đọc
        </label>
        <select
          id="voice-select"
          className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150"
          value={selectedVoice.id}
          onChange={handleVoiceChange}
        >
          {voiceOptions.map((voice) => (
            <option key={voice.id} value={voice.id}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SliderControl
          label="Tốc độ"
          value={speechSettings.speed}
          min={0.5}
          max={2.0}
          step={0.1}
          onChange={(val) => handleSettingChange('speed', val)}
        />
        <SliderControl
          label="Cao độ"
          value={speechSettings.pitch}
          min={0.5}
          max={1.5}
          step={0.1}
          onChange={(val) => handleSettingChange('pitch', val)}
        />
        <SliderControl
          label="Âm lượng"
          value={speechSettings.volume}
          min={0}
          max={1}
          step={0.05}
          onChange={(val) => handleSettingChange('volume', val)}
        />
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isLoading || isSubmitDisabled}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? <LoadingSpinner /> : null}
          {isLoading ? 'Đang tạo âm thanh...' : 'Tạo giọng đọc'}
        </button>
      </div>
    </form>
  );
};

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({ label, value, min, max, step, onChange }) => {
  return (
    <div>
      <label className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        <span>{label}</span>
        <span className="text-slate-500 dark:text-slate-400">{value.toFixed(2)}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-emerald-500"
      />
    </div>
  );
}