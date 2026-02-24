'use client'

import { useState, useEffect } from 'react'

interface Track {
  id: string
  prompt: string
  name: string
  date: string
}

const FLSTUDIO_PATHS = {
  'Windows': '%USERPROFILE%\\Documents\\FL Studio\\Projects',
  'macOS': '~/Music/FL Studio/Projects',
  'Default Downloads': '~/Downloads',
}

export default function Home() {
  const [prompts, setPrompts] = useState<Track[]>([])
  const [prompt, setPrompt] = useState('')
  const [trackName, setTrackName] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('suno2fl-prompts')
    if (saved) setPrompts(JSON.parse(saved))
  }, [])

  const savePrompt = () => {
    if (!prompt) return
    const track: Track = {
      id: Date.now().toString(),
      prompt,
      name: trackName || `Track ${prompts.length + 1}`,
      date: new Date().toLocaleDateString()
    }
    const updated = [track, ...prompts]
    setPrompts(updated)
    localStorage.setItem('suno2fl-prompts', JSON.stringify(updated))
    setPrompt('')
    setTrackName('')
  }

  const deletePrompt = (id: string) => {
    const updated = prompts.filter(p => p.id !== id)
    setPrompts(updated)
    localStorage.setItem('suno2fl-prompts', JSON.stringify(updated))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const openSuno = () => {
    window.open('https://suno.ai', '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Suno2FL
        </h1>
        <p className="text-slate-400 mt-2">Suno → FLStudio Workflow Helper</p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-8">
        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={openSuno}
            className="p-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-xl text-white hover:scale-105 transition-all"
          >
            🎵 Open Suno AI
          </button>
          <div className="p-6 bg-slate-800 rounded-2xl">
            <h3 className="text-white font-bold mb-4">📂 FLStudio Folders</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Projects:</span>
                <button onClick={() => copyToClipboard(FLSTUDIO_PATHS.Windows)} className="text-cyan-400 hover:underline">Copy Path</button>
              </div>
              <p className="text-slate-500 text-xs">{FLSTUDIO_PATHS.Windows}</p>
            </div>
          </div>
        </div>

        {/* Save Prompt */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-8">
          <h3 className="text-white font-bold mb-4">💾 Save Prompt for Later</h3>
          <div className="space-y-4">
            <input
              type="text"
              value={trackName}
              onChange={(e) => setTrackName(e.target.value)}
              placeholder="Track name (optional)"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500"
            />
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Paste your Suno prompt here..."
              className="w-full h-32 p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 resize-none"
            />
            <button
              onClick={savePrompt}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-bold text-white"
            >
              Save Prompt
            </button>
          </div>
        </div>

        {/* Saved Prompts */}
        {prompts.length > 0 && (
          <div className="bg-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4">📋 Saved Prompts ({prompts.length})</h3>
            <div className="space-y-3">
              {prompts.map((track) => (
                <div key={track.id} className="p-4 bg-slate-900 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-cyan-400 font-bold">{track.name}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(track.prompt)}
                        className="text-xs text-slate-500 hover:text-white"
                      >
                        📋 Copy
                      </button>
                      <button
                        onClick={() => deletePrompt(track.id)}
                        className="text-xs text-red-500 hover:text-red-400"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm truncate">{track.prompt}</p>
                  <span className="text-slate-600 text-xs">{track.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workflow Guide */}
        <div className="mt-8 bg-slate-800/50 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-4">🔄 Quick Workflow</h3>
          <ol className="space-y-2 text-slate-400">
            <li className="flex gap-3"><span className="text-cyan-400">1.</span> Save your best prompts here</li>
            <li className="flex gap-3"><span className="text-cyan-400">2.</span> Click "Open Suno" and generate tracks</li>
            <li className="flex gap-3"><span className="text-cyan-400">3.</span> Download stems/audio files</li>
            <li className="flex gap-3"><span className="text-cyan-400">4.</span> Drag into FLStudio → Projects folder</li>
            <li className="flex gap-3"><span className="text-cyan-400">5.</span> Open in FLStudio and remix!</li>
          </ol>
        </div>
      </main>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖 | Suno2FL Workflow Helper</p>
      </footer>
    </div>
  )
}
