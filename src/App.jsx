import { useState } from 'react'
import Setup from './components/Setup'
import Game from './components/Game'

function App() {
  const [gameState, setGameState] = useState('setup') // setup, game
  const [players, setPlayers] = useState([])
  const [mode, setMode] = useState('Veg')

  const startGame = (playerList, selectedMode) => {
    if (playerList.length === 0) return;
    // ensure names are not empty
    const validPlayers = playerList.map(p => p.trim() || 'Player').filter(p => p);
    setPlayers(validPlayers.length > 0 ? validPlayers : ['Player 1']);
    setMode(selectedMode)
    setGameState('game')
  }

  const endGame = () => {
    setGameState('setup')
  }

  return (
    <div className="w-full flex flex-col justify-center items-center min-h-screen">
      {gameState === 'setup' && <Setup onStart={startGame} />}
      {gameState === 'game' && <Game players={players} mode={mode} onEnd={endGame} />}
    </div>
  )
}

export default App
