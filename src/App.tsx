/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Download, Film, RefreshCw} from 'lucide-react';

interface ExportFile {
  name: string;
  size: number;
  mtimeMs: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function App() {
  const [files, setFiles] = useState<ExportFile[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExports = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/exports');
      const data = await res.json();
      setFiles(Array.isArray(data.files) ? data.files : []);
    } catch {
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExports();
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-6 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-800 pb-6">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
              hyperframes-workspace/exports
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Rendered Video Exports
            </h1>
          </div>
          <button
            type="button"
            onClick={loadExports}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-200 hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </header>

        {loading ? (
          <p className="text-sm text-neutral-400 font-mono">Loading exports...</p>
        ) : files.length === 0 ? (
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-8 text-center text-sm text-neutral-400">
            No MP4 files found in <code className="text-neutral-200">hyperframes-workspace/exports/</code>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.map((file) => (
              <article
                key={file.name}
                className="flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60"
              >
                <div className="bg-black flex items-center justify-center aspect-[9/16] max-h-[420px]">
                  <video
                    src={`/exports/${encodeURIComponent(file.name)}`}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3 border-t border-neutral-800">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium text-white truncate">
                      <Film className="w-4 h-4 text-neutral-400 shrink-0" />
                      <span className="truncate" title={file.name}>
                        {file.name}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 font-mono mt-0.5">
                      {formatBytes(file.size)}
                    </p>
                  </div>
                  <a
                    href={`/exports/${encodeURIComponent(file.name)}?download=1`}
                    download={file.name}
                    className="inline-flex items-center gap-1.5 shrink-0 rounded-lg bg-white text-neutral-950 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
