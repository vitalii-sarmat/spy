import { useState, useEffect } from 'react'
import './App.css'
import placesData from './data/places.json'

function App() {
  const [screen, setScreen] = useState('players') // 'players', 'spies', 'game', 'playerTurn'
  const [players, setPlayers] = useState([])
  const [playerName, setPlayerName] = useState('')
  const [numSpies, setNumSpies] = useState(1)
  const [gameData, setGameData] = useState(null)
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [showPlayerInfo, setShowPlayerInfo] = useState(false)

  const addPlayer = () => {
    if (playerName.trim() && players.length < 8) {
      setPlayers([...players, playerName.trim()])
      setPlayerName('')
    }
  }

  const removePlayer = (index) => {
    setPlayers(players.filter((_, i) => i !== index))
  }

  const startGame = () => {
    // Randomly select a place
    const randomPlace = placesData[Math.floor(Math.random() * placesData.length)]
    
    // Randomly select indices for spies (keep original player order)
    const allIndices = Array.from({ length: players.length }, (_, i) => i)
    const shuffledIndices = [...allIndices].sort(() => Math.random() - 0.5)
    const spyIndices = new Set(shuffledIndices.slice(0, numSpies))
    
    // Assign roles to players in their original order
    const playerRoles = players.map((player, index) => ({
      name: player,
      role: spyIndices.has(index) ? 'Шпигун' : 'Звичайний',
      place: spyIndices.has(index) ? null : randomPlace.place,
      category: randomPlace.category
    }))

    setGameData({
      place: randomPlace.place,
      category: randomPlace.category,
      playerRoles
    })
    setScreen('playerTurn')
    setCurrentPlayerIndex(0)
    setShowPlayerInfo(false)
  }

  const handlePlayerTurnClick = () => {
    if (!showPlayerInfo) {
      setShowPlayerInfo(true)
    } else {
      // Move to next player
      if (currentPlayerIndex < players.length - 1) {
        setCurrentPlayerIndex(currentPlayerIndex + 1)
        setShowPlayerInfo(false)
      } else {
        // Game finished
        setScreen('finished')
      }
    }
  }

  const resetGame = () => {
    setScreen('players')
    setPlayers([])
    setPlayerName('')
    setNumSpies(1)
    setGameData(null)
    setCurrentPlayerIndex(0)
    setShowPlayerInfo(false)
  }

  const playAgain = () => {
    // Keep players and numSpies, but start new game with new place and roles
    const randomPlace = placesData[Math.floor(Math.random() * placesData.length)]
    
    // Randomly select indices for spies (keep original player order)
    const allIndices = Array.from({ length: players.length }, (_, i) => i)
    const shuffledIndices = [...allIndices].sort(() => Math.random() - 0.5)
    const spyIndices = new Set(shuffledIndices.slice(0, numSpies))
    
    // Assign roles to players in their original order
    const playerRoles = players.map((player, index) => ({
      name: player,
      role: spyIndices.has(index) ? 'Шпигун' : 'Звичайний',
      place: spyIndices.has(index) ? null : randomPlace.place,
      category: randomPlace.category
    }))

    setGameData({
      place: randomPlace.place,
      category: randomPlace.category,
      playerRoles
    })
    setScreen('playerTurn')
    setCurrentPlayerIndex(0)
    setShowPlayerInfo(false)
  }

  const maxSpies = Math.max(1, Math.floor(players.length / 2))
  const canStartGame = players.length >= 3 && numSpies >= 1 && numSpies <= maxSpies

  if (screen === 'players') {
    return (
      <div className="app">
        <h1>Гра Шпигун</h1>
        <div className="players-screen">
          <h2>Додайте гравців (макс. 8)</h2>
          <div className="input-group">
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
              placeholder="Ім'я гравця"
              disabled={players.length >= 8}
            />
            <button onClick={addPlayer} disabled={players.length >= 8 || !playerName.trim()}>
              Додати
            </button>
          </div>
          <div className="players-list">
            {players.map((player, index) => (
              <div key={index} className="player-item">
                <span>{player}</span>
                <button onClick={() => removePlayer(index)} className="remove-btn">×</button>
              </div>
            ))}
          </div>
          {players.length > 0 && (
            <button 
              onClick={() => setScreen('spies')} 
              className="next-btn"
              disabled={players.length < 3}
            >
              Далі
            </button>
          )}
          {players.length < 3 && players.length > 0 && (
            <p className="warning">Мінімум 3 гравці для гри</p>
          )}
        </div>
      </div>
    )
  }

  if (screen === 'spies') {
    return (
      <div className="app">
        <h1>Гра Шпигун</h1>
        <div className="spies-screen">
          <h2>Виберіть кількість шпигунів</h2>
          <div className="spies-selector">
            {[1, 2, 3].map(num => {
              const isDisabled = num > maxSpies
              return (
                <button
                  key={num}
                  onClick={() => !isDisabled && setNumSpies(num)}
                  className={numSpies === num ? 'active' : ''}
                  disabled={isDisabled}
                >
                  {num}
                </button>
              )
            })}
          </div>
          <p className="info">
            Гравців: {players.length} | Шпигунів: {numSpies} | Звичайних: {players.length - numSpies}
          </p>
          {numSpies > maxSpies && (
            <p className="warning">Максимум {maxSpies} шпигун(ів) для {players.length} гравців</p>
          )}
          <div className="buttons">
            <button onClick={() => setScreen('players')} className="back-btn">Назад</button>
            <button 
              onClick={startGame} 
              className="start-btn"
              disabled={!canStartGame}
            >
              Почати гру
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'playerTurn') {
    const currentPlayer = gameData.playerRoles[currentPlayerIndex]
    
    return (
      <div className="app">
        <div 
          className="player-turn-screen"
          onClick={handlePlayerTurnClick}
        >
          {!showPlayerInfo ? (
            <div className="player-name-display">
              <h1>{currentPlayer.name}</h1>
              <p className="hint">Натисніть на екран</p>
            </div>
          ) : (
            <div className="player-info">
              <h2>{currentPlayer.name}</h2>
              <div className="role-display">
                <p className="role">Роль: <strong>{currentPlayer.role}</strong></p>
                <p className="category">Категорія: <strong>{currentPlayer.category}</strong></p>
                {currentPlayer.place && (
                  <p className="place">Місце: <strong>{currentPlayer.place}</strong></p>
                )}
                {!currentPlayer.place && (
                  <p className="spy-message">Ви шпигун! Вгадайте місце.</p>
                )}
              </div>
              <p className="hint">Натисніть для наступного гравця</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (screen === 'finished') {
    return (
      <div className="app">
        <h1>Гра завершена!</h1>
        <p>Всі гравці побачили свої ролі</p>
        <div className="finished-buttons">
          <button onClick={playAgain} className="play-again-btn">Зіграти ще</button>
          <button onClick={resetGame} className="reset-btn">Нова гра</button>
        </div>
      </div>
    )
  }

  return null
}

export default App
