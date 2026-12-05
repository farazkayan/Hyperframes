/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-8 font-sans">
      <div className="max-w-lg w-full border border-neutral-800 rounded-xl bg-neutral-900/60 p-8 space-y-4">
        <p className="text-xs uppercase tracking-widest text-neutral-400">
          CLI Video Environment
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          HyperFrames Workspace Ready
        </h1>
        <p className="text-sm text-neutral-300 leading-relaxed">
          This workspace is configured for CLI-based HyperFrames video editing rather than a browser
          app. Return anytime in chat with a video brief or source assets to start a new isolated
          project under <code className="text-neutral-100">hyperframes-workspace/projects/</code>.
        </p>
        <div className="pt-2 border-t border-neutral-800 text-xs text-neutral-400 space-y-1 font-mono">
          <p>Guide: hyperframes-workspace/AI_STUDIO_INSTRUCTIONS.md</p>
          <p>Starter: hyperframes-workspace/projects/_starter/</p>
          <p>Smoke Test MP4: hyperframes-workspace/exports/smoke-test-draft.mp4</p>
        </div>
      </div>
    </main>
  );
}
