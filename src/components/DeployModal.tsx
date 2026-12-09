import React from 'react';
import { Download, X } from 'lucide-react';
import { TANKS_DATABASE } from '../data/tanks';

interface DeployModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeployModal: React.FC<DeployModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadJson = () => {
    const payload = JSON.stringify(
      {
        archive: 'Vanguard Armor Archive',
        exportedAt: new Date().toISOString(),
        unitCount: TANKS_DATABASE.length,
        units: TANKS_DATABASE.map(({ image: _img, ...rest }) => rest),
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'world-mbt-database.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deploy-modal-title"
    >
      <div className="w-full max-w-xl bg-[#0D121B] border border-slate-700 p-6 hud-frame space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-mono-tabular text-cyan-400">靜態 SPA 部署與資料匯出</p>
            <h2 id="deploy-modal-title" className="font-display text-xl font-bold text-slate-100 mt-1">
              GitHub Pages 部署指南與規格檔匯出
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-100 border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer"
            aria-label="關閉視窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
          <p>
            本系統已於編譯設定中配置相對路徑（<code className="font-mono-tabular text-cyan-300">base: &apos;./&apos;</code>），所有圖片、樣式與資料庫皆打包為純靜態網頁資源，可直接部署至任何 GitHub Pages 子路徑（如{' '}
            <code className="font-mono-tabular text-slate-200">username.github.io/repo-name/</code>）。
          </p>
          <div className="bg-[#070A0F] border border-slate-800 p-3.5 font-mono-tabular text-xs text-slate-300 space-y-1.5">
            <p className="text-slate-400">1. 建置靜態網頁輸出目錄 (dist/)：</p>
            <p className="text-cyan-300">npm install &amp;&amp; npm run build</p>
            <p className="text-slate-400 pt-1">2. 將 dist/ 目錄內容推送至 gh-pages 分支或設定 GitHub Actions 部署。</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="px-4 py-2 bg-cyan-500/15 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/25 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>下載機體資料庫 (JSON)</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-slate-700 text-slate-300 hover:text-slate-100 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            關閉
          </button>
        </div>
      </div>
    </div>
  );
};
