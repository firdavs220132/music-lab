import { exportCollections, importCollections, getStorageUsage, type Track, type Playlist } from './library'

interface Props {
  liked: string[]
  saved: Track[]
  playlists: Playlist[]
  history: Track[]
  onImport: (data: { likes: string[]; tracks: Track[]; playlists: Playlist[]; history: Track[] }) => void
  onStatus: (message: string) => void
}

export function CollectionTools({ liked, saved, playlists, history, onImport, onStatus }: Props) {
  function handleExport() {
    const json = exportCollections(liked, saved, playlists, history)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'music-lab-collection.json'
    a.click()
    URL.revokeObjectURL(url)
    onStatus('Collection exported.')
  }

  function handleImport() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = () => {
      const file = input.files?.[0]
      if (!file) return
      file.text().then(content => {
        const data = importCollections(content)
        if (!data) { onStatus('Invalid collection file.'); return }
        onImport(data)
        onStatus('Collection imported successfully.')
      }).catch(() => onStatus('Could not read file.'))
    }
    input.click()
  }

  const usage = getStorageUsage()

  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem' }}>
      <button className="chip" onClick={handleExport}>Export collection</button>
      <button className="chip" onClick={handleImport}>Import collection</button>
      <span className="muted" style={{ fontSize: '0.75rem' }}>Storage: {(usage.used / 1024).toFixed(1)} KB</span>
    </div>
  )
}
