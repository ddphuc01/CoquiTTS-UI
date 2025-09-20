import React, { useState, useCallback, useEffect } from 'react';
import { TTSForm } from './components/TTSForm';
import { AudioPlayer } from './components/AudioPlayer';
import { Footer } from './components/Footer';
import { VoiceCloning } from './components/VoiceCloning';
import { WhisperXTranscription } from './components/WhisperXTranscription';
import type { VoiceOption, SpeechSettings } from './types';
import { DEFAULT_SPEECH_SETTINGS, INITIAL_VOICE_OPTIONS } from './constants';

const parseSrtContent = (srtContent: string): string => {
    const lines = srtContent.split(/\r?\n/);
    let textContent = '';
    for (const line of lines) {
        if (line.trim() === '' || /^\d+$/.test(line.trim()) || line.includes('-->')) {
            continue;
        }
        textContent += line.trim() + ' ';
    }
    return textContent.trim();
};

const CoquiIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
    <path d="M6 15V9C6 5.68629 8.68629 3 12 3C15.3137 3 18 5.68629 18 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15V21M12 21H9M12 21H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 10H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 10H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.92893 5.92893L6.22183 5.22183" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.7782 5.22183L17.0711 5.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface TabButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
    const activeClasses = "bg-emerald-100 dark:bg-slate-700 text-emerald-700 dark:text-emerald-400";
    const inactiveClasses = "text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 hover:text-slate-800 dark:hover:text-slate-200";
    return (
        <button
            type="button"
            onClick={onClick}
            className={`whitespace-nowrap py-2 px-4 font-medium text-sm rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 focus:ring-emerald-500 ${isActive ? activeClasses : inactiveClasses}`}
            aria-current={isActive ? 'page' : undefined}
        >
            {label}
        </button>
    );
};


const App: React.FC = () => {
  const [text, setText] = useState<string>("Xin chào, đây là một bài kiểm tra giao diện Text-to-Speech của Coqui. Tôi hy vọng bạn sẽ thích trải nghiệm này.");
  const [voiceOptions, setVoiceOptions] = useState<VoiceOption[]>(INITIAL_VOICE_OPTIONS);
  const [selectedVoice, setSelectedVoice] = useState<VoiceOption>(voiceOptions[0]);
  const [speechSettings, setSpeechSettings] = useState<SpeechSettings>(DEFAULT_SPEECH_SETTINGS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'text' | 'srt' | 'cloning' | 'transcription'>('text');
  const [srtFileName, setSrtFileName] = useState<string | null>(null);
  const [srtText, setSrtText] = useState<string>('');
  
  useEffect(() => {
    if (!voiceOptions.find(v => v.id === selectedVoice.id)) {
      setSelectedVoice(voiceOptions[0]);
    }
  }, [voiceOptions, selectedVoice.id]);


  const handleNewVoiceCreated = (newVoice: VoiceOption) => {
    setVoiceOptions(prevOptions => [...prevOptions, newVoice]);
    setActiveTab('text'); // Switch back to text tab to use the new voice
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSrtFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const parsedText = parseSrtContent(content);
        setSrtText(parsedText);
      };
      reader.readAsText(file);
    }
  };

  const handleGenerateSpeech = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);

    const textToSynthesize = activeTab === 'text' ? text : srtText;

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: textToSynthesize,
          speaker_wav: selectedVoice.id,
          language: "vi",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.detail || `Lỗi máy chủ: ${response.status} ${response.statusText}`);
      }

      const audioBlob = await response.blob();
      const newAudioUrl = URL.createObjectURL(audioBlob);
      setAudioUrl(newAudioUrl);

    } catch (err) {
      console.error("API Error:", err);
      if (err instanceof Error) {
        setError(`Không thể tạo giọng đọc: ${err.message}. Đảm bảo rằng backend của bạn đang chạy và có thể truy cập.`);
      } else {
        setError("Đã xảy ra lỗi không xác định.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [text, srtText, activeTab, selectedVoice, speechSettings, audioUrl]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <header className="sticky top-0 z-20 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-3">
                        <CoquiIcon />
                        <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">
                            Coqui TTS
                        </span>
                    </div>
                    
                    <nav className="flex items-center space-x-1 md:space-x-2">
                         <TabButton
                            label="Văn bản"
                            isActive={activeTab === 'text'}
                            onClick={() => setActiveTab('text')}
                            />
                            <TabButton
                            label="Tệp SRT"
                            isActive={activeTab === 'srt'}
                            onClick={() => setActiveTab('srt')}
                            />
                            <TabButton
                            label="Chuyển đổi Audio"
                            isActive={activeTab === 'transcription'}
                            onClick={() => setActiveTab('transcription')}
                            />
                            <TabButton
                            label="Tạo Giọng Đọc"
                            isActive={activeTab === 'cloning'}
                            onClick={() => setActiveTab('cloning')}
                            />
                    </nav>
                </div>
            </div>
        </header>

      <div className="container mx-auto px-4 max-w-4xl">
        <main className="py-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
            <div className="p-6 md:p-8">
                {activeTab === 'text' && (
                <div>
                    <label htmlFor="text-input" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Văn bản cần tổng hợp
                    </label>
                    <textarea
                    id="text-input"
                    rows={6}
                    className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Nhập văn bản của bạn ở đây..."
                    />
                </div>
                )}

                {activeTab === 'srt' && (
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Tải lên tệp .srt
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-slate-600 dark:text-slate-400">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500">
                            <span>Tải lên một tệp</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".srt" onChange={handleFileChange} />
                        </label>
                        <p className="pl-1">hoặc kéo và thả</p>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-500">
                        Chỉ chấp nhận tệp SRT
                        </p>
                        {srtFileName && <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 pt-2">{srtFileName}</p>}
                    </div>
                    </div>
                </div>
                )}

                {activeTab === 'cloning' && (
                  <div>
                    <VoiceCloning onNewVoiceCreated={handleNewVoiceCreated} />
                  </div>
                )}

                {activeTab === 'transcription' && (
                  <div>
                    <WhisperXTranscription />
                  </div>
                )}

                {(activeTab === 'text' || activeTab === 'srt') && (
                <>
                    <TTSForm
                    voiceOptions={voiceOptions}
                    selectedVoice={selectedVoice}
                    setSelectedVoice={setSelectedVoice}
                    speechSettings={speechSettings}
                    setSpeechSettings={setSpeechSettings}
                    isLoading={isLoading}
                    onSubmit={handleGenerateSpeech}
                    isSubmitDisabled={(activeTab === 'text' && !text.trim()) || (activeTab === 'srt' && !srtText.trim())}
                    />
                    {error && (
                    <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
                        <p><span className="font-semibold">Lỗi:</span> {error}</p>
                    </div>
                    )}
                    <AudioPlayer audioUrl={audioUrl} isLoading={isLoading} />
                </>
                )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
