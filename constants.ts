import type { VoiceOption, SpeechSettings } from './types';

export const DEFAULT_SPEECH_SETTINGS: SpeechSettings = {
  speed: 1.0,
  pitch: 1.0,
  volume: 0.8,
};

export const INITIAL_VOICE_OPTIONS: VoiceOption[] = [
  { id: "vi-vn-standard-a", name: "Mai (Giọng nữ miền Bắc)", lang: "vi-VN" },
  { id: "vi-vn-standard-b", name: "Lâm (Giọng nam miền Nam)", lang: "vi-VN" },
  { id: "vi-vn-standard-c", name: "Hương (Giọng nữ miền Trung - Ấm áp)", lang: "vi-VN" },
  { id: "vi-vn-standard-d", name: "Bảo (Giọng nam Hà Nội - Chính luận)", lang: "vi-VN" },
];