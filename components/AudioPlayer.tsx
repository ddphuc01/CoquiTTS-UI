import React from 'react';

interface AudioPlayerProps {
  audioUrl: string | null;
  isLoading: boolean;
}

const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


export const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioUrl, isLoading }) => {
    
  if (isLoading) {
    return (
        <div className="mt-6 p-6 bg-slate-100 dark:bg-slate-700/50 rounded-lg animate-pulse">
            <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-3/4 mx-auto"></div>
        </div>
    );
  }
    
  if (!audioUrl) {
    return null;
  }

  return (
    <div className="mt-6 p-6 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
      <h3 className="text-lg font-semibold text-center mb-4">Âm thanh đã tạo</h3>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <audio controls src={audioUrl} className="w-full flex-grow">
          Trình duyệt của bạn không hỗ trợ phần tử âm thanh.
        </audio>
        <a
          href={audioUrl}
          download="speech.wav"
          className="w-full md:w-auto flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Tải xuống
        </a>
      </div>
    </div>
  );
};
