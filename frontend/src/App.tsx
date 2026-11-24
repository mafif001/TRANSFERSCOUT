import { useEffect, useState } from 'react'
import type { Player } from './types'

function App() {
  const [players, setPlayers] = useState<Player[]>([])
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('/players.json')
      .then((response) => response.json())
      .then((data: Player[]) => setPlayers(data))
      .catch(() => setError('Could not load players.json'))
  }, [])

  if (error) return <p>{error}</p>
  if (players.length === 0) return <p>Loading…</p>

  const matches =
    query.trim() === ''
      ? []
      : players
          .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 8)

  return (
    <div>
      <h1>TransferScout</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for a player…"
      />
      <ul>
        {matches.map((p) => (
          <li key={`${p.name}-${p.club}`}>
            {p.name}, {p.position}, {p.club}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App