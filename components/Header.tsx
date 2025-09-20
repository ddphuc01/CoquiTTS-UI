import React from 'react';

const CoquiIcon: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
    <path d="M6 15V9C6 5.68629 8.68629 3 12 3C15.3137 3 18 5.68629 18 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15V21M12 21H9M12 21H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 10H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 10H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.92893 5.92893L6.22183 5.22183" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.7782 5.22183L17.0711 5.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center flex flex-col items-center">
       <div className="flex items-center gap-4">
        <CoquiIcon />
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">
          Giao diện Coqui TTS
        </h1>
      </div>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
        Làm cho văn bản của bạn trở nên sống động. Một giao diện tinh gọn, hiện đại để tổng hợp giọng nói chất lượng cao được cung cấp bởi Coqui TTS.
      </p>
    </header>
  );
};
