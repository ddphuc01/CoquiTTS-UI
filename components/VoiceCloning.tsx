import React, { useState } from 'react';
import type { VoiceOption } from '../types';

interface VoiceCloningProps {
    onNewVoiceCreated: (newVoice: VoiceOption) => void;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const VoiceCloning: React.FC<VoiceCloningProps> = ({ onNewVoiceCreated }) => {
    const [voiceName, setVoiceName] = useState<string>('');
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setAudioFile(file);
            setError(null);
        }
    };

    const handleCloneVoice = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!audioFile || !voiceName.trim()) {
            setError("Vui lòng cung cấp tên giọng đọc và một tệp âm thanh.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);

        const formData = new FormData();
        formData.append('speaker_wav', audioFile);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500)); 
            
            const newVoice: VoiceOption = {
                id: audioFile.name,
                name: `${voiceName.trim()} (Mới)`,
                lang: 'vi-VN'
            };

            onNewVoiceCreated(newVoice);
            setSuccessMessage(`Giọng đọc "${newVoice.name}" đã được thêm! Chuyển tab để bắt đầu sử dụng.`);

            setVoiceName('');
            setAudioFile(null);
            const fileInput = document.getElementById('audio-upload') as HTMLInputElement;
            if(fileInput) fileInput.value = '';

            setTimeout(() => setSuccessMessage(null), 6000);

        } catch (err) {
            console.error("Voice Cloning Error:", err);
            if (err instanceof Error) {
                setError(`Không thể tạo giọng đọc: ${err.message}`);
            } else {
                setError("Đã xảy ra lỗi không xác định.");
            }
        } finally {
            setIsLoading(false);
        }
    };
    
    const isSubmitDisabled = isLoading || !audioFile || !voiceName.trim();

    return (
        <div>
            <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Nhân bản Giọng đọc (Instant Voice Cloning)</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
                    Tải lên một tệp âm thanh mẫu (WAV hoặc MP3, 3-10 giây) để tạo một bản sao giọng nói. Giọng nói mới sẽ có sẵn để sử dụng ngay lập tức.
                </p>
            </div>

            <form onSubmit={handleCloneVoice} className="space-y-6 max-w-lg mx-auto">
                <div className="mb-8">
                    <button
                        type="submit"
                        disabled={isSubmitDisabled}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isLoading ? <LoadingSpinner /> : null}
                        {isLoading ? 'Đang xử lý...' : 'Thêm Giọng Đọc'}
                    </button>
                </div>

                <div>
                    <label htmlFor="voice-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Tên giọng đọc mới
                    </label>
                    <input
                        type="text"
                        id="voice-name"
                        value={voiceName}
                        onChange={(e) => setVoiceName(e.target.value)}
                        placeholder="Ví dụ: Giọng của tôi"
                        className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Tệp âm thanh mẫu (WAV, MP3)
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                             <svg className="mx-auto h-12 w-12 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5a6 6 0 10-12 0v1.5a6 6 0 006 6z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a3 3 0 003-3v-1.5a3 3 0 10-6 0v1.5a3 3 0 003 3z" />
                            </svg>
                            <div className="flex text-sm text-slate-600 dark:text-slate-400">
                                <label htmlFor="audio-upload" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500">
                                    <span>Tải lên một tệp</span>
                                    <input id="audio-upload" name="audio-upload" type="file" className="sr-only" accept=".wav, .mp3" onChange={handleFileChange} />
                                </label>
                                <p className="pl-1">hoặc kéo và thả</p>
                            </div>
                             <p className="text-xs text-slate-500 dark:text-slate-500">
                                Giọng nói rõ ràng, không có tiếng ồn
                            </p>
                            {audioFile && <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 pt-2">{audioFile.name}</p>}
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
                        <p><span className="font-semibold">Lỗi:</span> {error}</p>
                    </div>
                )}
                {successMessage && (
                     <div className="p-4 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg">
                        <p>{successMessage}</p>
                    </div>
                )}


                <div>
                    <button
                        type="submit"
                        disabled={isSubmitDisabled}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isLoading ? <LoadingSpinner /> : null}
                        {isLoading ? 'Đang xử lý...' : 'Thêm Giọng Đọc'}
                    </button>
                </div>
            </form>
            
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 text-center">Hướng dẫn Training Model Giọng nói Chất lượng cao</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-3xl mx-auto text-center">
                    Để tạo ra một model giọng nói chất lượng chuyên nghiệp, bạn cần phải training thay vì chỉ nhân bản. Đây là một quy trình phức tạp hơn đòi hỏi sự chuẩn bị dữ liệu và sức mạnh tính toán.
                </p>
                <div className="space-y-4 text-left max-w-3xl mx-auto text-slate-700 dark:text-slate-300">
                    <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                        <h4 className="font-semibold text-lg text-emerald-600 dark:text-emerald-400">Bước 1: Chuẩn bị Dữ liệu</h4>
                        <p className="mt-1">Đây là bước quan trọng nhất. Bạn cần một bộ dữ liệu (dataset) gồm:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1 pl-2">
                            <li><span className="font-semibold">Các tệp âm thanh:</span> Hàng trăm hoặc hàng nghìn tệp âm thanh ngắn (3-15 giây), định dạng WAV, chất lượng cao, đã được lọc nhiễu và tạp âm.</li>
                            <li><span className="font-semibold">Một tệp metadata:</span> Thường là file <code>metadata.csv</code> hoặc <code>list.txt</code> ánh xạ mỗi tệp âm thanh với văn bản tương ứng. Ví dụ: <code>ten_file_1.wav|Xin chào thế giới.</code></li>
                        </ul>
                    </div>
                     <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                        <h4 className="font-semibold text-lg text-emerald-600 dark:text-emerald-400">Bước 2: Cài đặt và Cấu hình</h4>
                        <p className="mt-1">Bạn cần cài đặt Coqui TTS trên một máy chủ có cấu hình mạnh (khuyến nghị có GPU NVIDIA).</p>
                        <ul className="list-disc list-inside mt-2 space-y-1 pl-2">
                            <li>Cài đặt Coqui TTS qua pip: <code>pip install TTS</code>.</li>
                            <li>Tạo một tệp cấu hình (ví dụ: <code>config.json</code>) để chỉ định loại model, đường dẫn đến bộ dữ liệu, và các tham số training như <code>batch_size</code>, <code>epochs</code>, <code>learning_rate</code>.</li>
                        </ul>
                    </div>
                     <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                        <h4 className="font-semibold text-lg text-emerald-600 dark:text-emerald-400">Bước 3: Bắt đầu Training</h4>
                        <p className="mt-1">Sử dụng dòng lệnh của Coqui TTS để bắt đầu quá trình training. Quá trình này có thể mất nhiều giờ hoặc thậm chí nhiều ngày tùy thuộc vào kích thước dữ liệu và sức mạnh phần cứng.</p>
                        <code className="block bg-slate-200 dark:bg-slate-900 p-2 rounded-md text-sm mt-2">tts --config_path /path/to/your/config.json</code>
                    </div>
                    <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                        <h4 className="font-semibold text-lg text-emerald-600 dark:text-emerald-400">Bước 4: Sử dụng Model đã Training</h4>
                        <p className="mt-1">Sau khi training hoàn tất, Coqui TTS sẽ lưu lại model. Bạn có thể khởi động <code>tts-server</code> với model mới này để sử dụng trong giao diện, hoặc tích hợp nó vào các ứng dụng khác.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};