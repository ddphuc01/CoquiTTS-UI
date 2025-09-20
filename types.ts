export interface VoiceOption {
  id: string;
  name: string;
  lang: string;
}

export interface SpeechSettings {
  speed: number;
  pitch: number;
  volume: number;
}

export interface TranscriptionSegment {
  start: number;
  end: number;
  speaker: string;
  text: string;
}
