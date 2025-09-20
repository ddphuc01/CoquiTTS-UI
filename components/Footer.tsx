import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
      <p>
        Được xây dựng với React, TypeScript, và Tailwind CSS.
      </p>
      <p className="mt-1">
        Đây là một giao diện mẫu cho{' '}
        <a 
            href="https://coqui.ai/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
        >
            Coqui TTS
        </a>.
      </p>
    </footer>
  );
};
