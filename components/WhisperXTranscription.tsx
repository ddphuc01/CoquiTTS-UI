import React, { useState, useCallback } from 'react';
import type { TranscriptionSegment } from '../types';

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


const formatTime = (seconds: number): string => {
    const date = new Date(0);
    date.setSeconds(seconds);
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const secs = date.getUTCSeconds().toString().padStart(2, '0');
    const ms = (seconds % 1).toFixed(3).substring(2, 5);
    return `${hours}:${minutes}:${secs},${ms}`;
};

const generateSrtContent = (segments: TranscriptionSegment[]): string => {
    return segments.map((segment, index) => {
        const startTime = formatTime(segment.start);
        const endTime = formatTime(segment.end);
        return `${index + 1}\n${startTime} --> ${endTime}\n${segment.speaker}: ${segment.text.trim()}\n`;
    }).join('\n');
};


export const WhisperXTranscription: React.FC = () => {
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<TranscriptionSegment[] | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setAudioFile(file);
            setError(null);
            setResult(null);
        }
    };

    const handleTranscription = useCallback(async () => {
        if (!audioFile) {
            setError("Vui lòng chọn một tệp âm thanh để bắt đầu.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        // --- MOCK API CALL ---
        // In a real application, you would make a fetch request here.
        // const formData = new FormData();
        // formData.append('audio_file', audioFile);
        // const response = await fetch('/api/transcribe', { method: 'POST', body: formData });
        
        await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate network and processing delay

        try {
            // Mocked successful response from a WhisperX backend
            const mockResponse = {
                ok: true,
                json: async () => ({
                    segments: [
                        { start: 0.52, end: 3.21, speaker: "SPEAKER_00", text: "Xin chào, đây là một buổi thử nghiệm tính năng chuyển đổi âm thanh." },
                        { start: 3.55, end: 5.89, speaker: "SPEAKER_01", text: "Tuyệt vời, hệ thống có vẻ nhận diện giọng nói rất tốt." },
                        { start: 6.10, end: 8.45, speaker: "SPEAKER_00", text: "Đúng vậy, cả dấu câu và ngữ điệu đều được ghi lại." },
                        { start: 8.92, end: 11.50, speaker: "SPEAKER_01", text: "Tôi nghĩ tính năng này sẽ rất hữu ích cho việc tạo phụ đề." }
                    ]
                }),
            };
            
            if (!mockResponse.ok) {
                 throw new Error("Lỗi từ máy chủ.");
            }
            
            const data = await mockResponse.json();
            setResult(data.segments);

        } catch (err) {
            console.error("Transcription Error:", err);
            setError("Không thể chuyển đổi âm thanh. Vui lòng thử lại.");
        } finally {
            setIsLoading(false);
        }

    }, [audioFile]);

    const handleDownloadSrt = () => {
        if (!result) return;
        const srtContent = generateSrtContent(result);
        const blob = new Blob([srtContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${audioFile?.name.replace(/\.[^/.]+$/, "") || 'transcription'}.srt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };


    return (
        <div>
            <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Chuyển đổi Audio sang Text (WhisperX)</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
                    Tải lên một tệp âm thanh để chuyển đổi thành văn bản, nhận dạng nhiều người nói và xuất ra định dạng tệp phụ đề SRT.
                </p>
            </div>

            <div className="space-y-6 max-w-lg mx-auto">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Tệp âm thanh (MP3, WAV, M4A)
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                             <svg className="mx-auto h-12 w-12 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5a6 6 0 10-12 0v1.5a6 6 0 006 6zM9.75 12a.75.75 0 01.75-.75h3a.75.75 0 010 1.5h-3a.75.75 0 01-.75-.75z" />
                            </svg>
                            <div className="flex text-sm text-slate-600 dark:text-slate-400">
                                <label htmlFor="audio-upload-transcribe" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500">
                                    <span>Tải lên một tệp</span>
                                    <input id="audio-upload-transcribe" name="audio-upload" type="file" className="sr-only" accept=".wav, .mp3, .m4a" onChange={handleFileChange} />
                                </label>
                                <p className="pl-1">hoặc kéo và thả</p>
                            </div>
                            {audioFile && <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 pt-2">{audioFile.name}</p>}
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                     <button
                        type="button"
                        onClick={handleTranscription}
                        disabled={isLoading || !audioFile}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isLoading ? <LoadingSpinner /> : null}
                        {isLoading ? 'Đang chuyển đổi...' : 'Bắt đầu chuyển đổi'}
                    </button>
                    <button
                        type="button"
                        onClick={handleTranscription}
                        disabled={isLoading || !audioFile}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isLoading ? <LoadingSpinner /> : null}
                        {isLoading ? 'Đang chuyển đổi...' : 'Bắt đầu chuyển đổi'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="mt-6 max-w-lg mx-auto p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
                    <p><span className="font-semibold">Lỗi:</span> {error}</p>
                </div>
            )}

            {isLoading && (
                 <div className="mt-8">
                    <div className="animate-pulse space-y-4 max-w-full mx-auto">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
                    </div>
                </div>
            )}

            {result && (
                <div className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Kết quả chuyển đổi</h3>
                        <button
                            onClick={handleDownloadSrt}
                            className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
                        >
                           <DownloadIcon className="w-5 h-5 mr-2" />
                           Tải xuống tệp .srt
                        </button>
                    </div>
                    <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg space-y-4 max-h-96 overflow-y-auto">
                        {result.map((segment, index) => (
                            <div key={index} className="flex items-start text-sm">
                                <div className="w-36 flex-shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                                    [{formatTime(segment.start)}]
                                </div>
                                <div className="flex-grow">
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{segment.speaker}: </span>
                                    <span className="text-slate-800 dark:text-slate-200">{segment.text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
};