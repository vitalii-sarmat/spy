import { useState, useEffect } from 'react'
import './App.css'
import { LANGUAGES, loadLanguage, saveLanguage, places, translations, rules } from './i18n'

const MAX_PLAYERS = 8
const MIN_PLAYERS = 3

function shuffle(array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

function RulesModal({ language, onClose }) {
  const t = translations[language]

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rules-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="rules-title">{t.rules}</h2>
          <button className="modal-close" onClick={onClose} aria-label={t.close}>×</button>
        </div>
        <div className="modal-body">
          {rules[language].map(section => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <ul>
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState(loadLanguage)
  const [showRules, setShowRules] = useState(false)
  const [screen, setScreen] = useState('players') // 'players', 'spies', 'playerTurn', 'finished'
  const [players, setPlayers] = useState([])
  const [playerName, setPlayerName] = useState('')
  const [numSpies, setNumSpies] = useState(1)
  const [gameData, setGameData] = useState(null)
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [showPlayerInfo, setShowPlayerInfo] = useState(false)

  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
  }, [language, t.title])

  const changeLanguage = (code) => {
    setLanguage(code)
    saveLanguage(code)
  }

  const addPlayer = () => {
    if (playerName.trim() && players.length < MAX_PLAYERS) {
      setPlayers([...players, playerName.trim()])
      setPlayerName('')
    }
  }

  const removePlayer = (index) => {
    setPlayers(players.filter((_, i) => i !== index))
  }

  // Deals a new place and roles; keeps players and number of spies.
  const startGame = () => {
    const placeList = places[language]
    const randomPlace = placeList[Math.floor(Math.random() * placeList.length)]
    const spyIndices = new Set(shuffle(players.map((_, i) => i)).slice(0, numSpies))

    // Players keep their original order
    const playerRoles = players.map((player, index) => ({
      name: player,
      isSpy: spyIndices.has(index),
      place: spyIndices.has(index) ? null : randomPlace.place,
      category: randomPlace.category
    }))

    setGameData({ place: randomPlace.place, category: randomPlace.category, playerRoles })
    setScreen('playerTurn')
    setCurrentPlayerIndex(0)
    setShowPlayerInfo(false)
  }

  const handlePlayerTurnClick = () => {
    if (!showPlayerInfo) {
      setShowPlayerInfo(true)
    } else if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1)
      setShowPlayerInfo(false)
    } else {
      setScreen('finished')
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

  const maxSpies = Math.max(1, Math.floor(players.length / 2))
  const canStartGame = players.length >= MIN_PLAYERS && numSpies >= 1 && numSpies <= maxSpies

  const renderScreen = () => {
    if (screen === 'players') {
      return (
        <div className="app">
          <div className="language-switch" role="group" aria-label={t.language}>
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                className={language === lang.code ? 'active' : ''}
                aria-pressed={language === lang.code}
                onClick={() => changeLanguage(lang.code)}
                title={lang.label}
              >
                {lang.short}
              </button>
            ))}
          </div>
          <h1>{t.title}</h1>
          <div className="players-screen">
            <h2>{t.addPlayers(MAX_PLAYERS)}</h2>
            <div className="input-group">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                placeholder={t.playerName}
                disabled={players.length >= MAX_PLAYERS}
              />
              <button onClick={addPlayer} disabled={players.length >= MAX_PLAYERS || !playerName.trim()}>
                {t.add}
              </button>
            </div>
            <div className="players-list">
              {players.map((player, index) => (
                <div key={index} className="player-item">
                  <span>{player}</span>
                  <button onClick={() => removePlayer(index)} className="remove-btn" aria-label={t.remove}>×</button>
                </div>
              ))}
            </div>
            {players.length > 0 && (
              <button
                onClick={() => setScreen('spies')}
                className="next-btn"
                disabled={players.length < MIN_PLAYERS}
              >
                {t.next}
              </button>
            )}
            {players.length < MIN_PLAYERS && players.length > 0 && (
              <p className="warning">{t.minPlayers(MIN_PLAYERS)}</p>
            )}
          </div>
        </div>
      )
    }

    if (screen === 'spies') {
      return (
        <div className="app">
          <h1>{t.title}</h1>
          <div className="spies-screen">
            <h2>{t.chooseSpies}</h2>
            <div className="spies-selector">
              {[1, 2, 3].map(num => (
                <button
                  key={num}
                  onClick={() => setNumSpies(num)}
                  className={numSpies === num ? 'active' : ''}
                  disabled={num > maxSpies}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="info">{t.summary(players.length, numSpies)}</p>
            <div className="buttons">
              <button onClick={() => setScreen('players')} className="back-btn">{t.back}</button>
              <button onClick={startGame} className="start-btn" disabled={!canStartGame}>
                {t.startGame}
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
          <div className="player-turn-screen" onClick={handlePlayerTurnClick}>
            {!showPlayerInfo ? (
              <div className="player-name-display">
                <h1>{currentPlayer.name}</h1>
                <p className="hint">{t.tapScreen}</p>
              </div>
            ) : (
              <div className="player-info">
                <h2>{currentPlayer.name}</h2>
                <div className="role-display">
                  <p className="role">{t.role}: <strong>{currentPlayer.isSpy ? t.roleSpy : t.roleRegular}</strong></p>
                  <p className="category">{t.category}: <strong>{currentPlayer.category}</strong></p>
                  {currentPlayer.isSpy ? (
                    <p className="spy-message">{t.spyMessage}</p>
                  ) : (
                    <p className="place">{t.place}: <strong>{currentPlayer.place}</strong></p>
                  )}
                </div>
                <p className="hint">{t.tapNext}</p>
              </div>
            )}
          </div>
        </div>
      )
    }

    if (screen === 'finished') {
      return (
        <div className="app">
          <h1>{t.finishedTitle}</h1>
          <p>{t.finishedText}</p>
          <div className="finished-buttons">
            <button onClick={startGame} className="play-again-btn">{t.playAgain}</button>
            <button onClick={resetGame} className="reset-btn">{t.newGame}</button>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <>
      {renderScreen()}
      <button
        className="rules-btn"
        onClick={() => setShowRules(true)}
        aria-label={t.rules}
        title={t.rules}
      >
        <BookIcon />
      </button>
      {showRules && <RulesModal language={language} onClose={() => setShowRules(false)} />}
    </>
  )
}

export default App
