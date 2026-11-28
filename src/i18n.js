import placesUa from './data/places.ua.json'
import placesEn from './data/places.en.json'

export const LANGUAGES = [
  { code: 'uk', label: 'Українська', short: 'UA' },
  { code: 'en', label: 'English', short: 'EN' }
]

const STORAGE_KEY = 'spy.language'

export function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.some(l => l.code === saved)) return saved
  } catch {
    // storage unavailable (private mode etc.) — fall back to default
  }
  return 'uk'
}

export function saveLanguage(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // ignore — the choice just won't persist
  }
}

export const places = { uk: placesUa, en: placesEn }

export const translations = {
  uk: {
    title: 'Гра Шпигун',
    language: 'Мова',
    addPlayers: (max) => `Додайте гравців (макс. ${max})`,
    playerName: "Ім'я гравця",
    add: 'Додати',
    remove: 'Видалити',
    next: 'Далі',
    minPlayers: (min) => `Мінімум ${min} гравці для гри`,
    chooseSpies: 'Виберіть кількість шпигунів',
    summary: (players, spies) =>
      `Гравців: ${players} | Шпигунів: ${spies} | Звичайних: ${players - spies}`,
    back: 'Назад',
    startGame: 'Почати гру',
    tapScreen: 'Натисніть на екран',
    role: 'Роль',
    roleSpy: 'Шпигун',
    roleRegular: 'Звичайний',
    category: 'Категорія',
    place: 'Місце',
    spyMessage: 'Ви шпигун! Вгадайте місце.',
    tapNext: 'Натисніть для наступного гравця',
    finishedTitle: 'Гра завершена!',
    finishedText: 'Всі гравці побачили свої ролі',
    playAgain: 'Зіграти ще',
    newGame: 'Нова гра',
    rules: 'Правила гри',
    close: 'Закрити'
  },
  en: {
    title: 'Spy Game',
    language: 'Language',
    addPlayers: (max) => `Add players (max ${max})`,
    playerName: 'Player name',
    add: 'Add',
    remove: 'Remove',
    next: 'Next',
    minPlayers: (min) => `At least ${min} players are needed`,
    chooseSpies: 'Choose the number of spies',
    summary: (players, spies) =>
      `Players: ${players} | Spies: ${spies} | Regular: ${players - spies}`,
    back: 'Back',
    startGame: 'Start game',
    tapScreen: 'Tap the screen',
    role: 'Role',
    roleSpy: 'Spy',
    roleRegular: 'Regular',
    category: 'Category',
    place: 'Place',
    spyMessage: "You're the spy! Guess the place.",
    tapNext: 'Tap for the next player',
    finishedTitle: 'Game over!',
    finishedText: 'All players have seen their roles',
    playAgain: 'Play again',
    newGame: 'New game',
    rules: 'Game rules',
    close: 'Close'
  }
}

export const rules = {
  uk: [
    {
      heading: 'Мета гри',
      items: [
        'Звичайні гравці мають викрити шпигуна.',
        'Шпигун має не видати себе й вгадати, де знаходяться всі інші.'
      ]
    },
    {
      heading: 'Підготовка',
      items: [
        'Додайте від 3 до 8 гравців і виберіть кількість шпигунів (не більше половини гравців).',
        'Передавайте телефон по колу. Кожен гравець натискає на екран, щоб таємно побачити свою роль, і натискає ще раз, щоб приховати її та передати телефон далі.',
        'Звичайні гравці бачать категорію та місце. Шпигун бачить лише категорію.'
      ]
    },
    {
      heading: 'Хід гри',
      items: [
        'Гравці по черзі ставлять одне одному запитання про місце, звертаючись на ім\'я. Наприклад: «Як часто ти тут буваєш?» або «Що ти тут зазвичай робиш?».',
        'Той, кому поставили запитання, відповідає і ставить наступне запитання іншому гравцеві (не тому, хто щойно питав його).',
        'Відповідайте так, щоб показати, що знаєте місце, але не підказати його шпигунові.',
        'Шпигун слухає уважно, відповідає обережно й намагається здогадатися, що це за місце.'
      ]
    },
    {
      heading: 'Звинувачення',
      items: [
        'Будь-якої миті гравець може звинуватити когось у шпигунстві. Якщо всі інші гравці погоджуються, звинувачений відкриває свою роль.',
        'Якщо це шпигун — перемагають звичайні гравці (якщо шпигунів кілька, продовжуйте, доки не знайдете всіх).',
        'Якщо звинуватили звичайного гравця — перемагає шпигун.'
      ]
    },
    {
      heading: 'Хід шпигуна',
      items: [
        'Шпигун може будь-якої миті зізнатися і назвати місце.',
        'Вгадав — шпигун перемагає. Не вгадав — перемагають звичайні гравці.'
      ]
    },
    {
      heading: 'Обмеження часу',
      items: [
        'Рекомендуємо грати раунд 8–10 хвилин. Коли час вийде, усі одночасно вказують на того, кого вважають шпигуном; вирішує більшість.'
      ]
    }
  ],
  en: [
    {
      heading: 'Goal',
      items: [
        'Regular players must expose the spy.',
        'The spy must stay hidden and figure out where everyone else is.'
      ]
    },
    {
      heading: 'Setup',
      items: [
        'Add 3 to 8 players and choose the number of spies (at most half of the players).',
        'Pass the phone around. Each player taps the screen to secretly see their role, then taps again to hide it and pass the phone on.',
        'Regular players see the category and the place. The spy sees only the category.'
      ]
    },
    {
      heading: 'Playing',
      items: [
        'Players take turns asking each other questions about the place, addressing someone by name. For example: "How often do you come here?" or "What do you usually do here?"',
        'The player who was asked answers, then asks the next question to someone else (not the person who just asked them).',
        'Answer in a way that proves you know the place without giving it away to the spy.',
        'The spy listens carefully, answers vaguely and tries to work out the place.'
      ]
    },
    {
      heading: 'Accusations',
      items: [
        'At any moment a player may accuse someone of being the spy. If all other players agree, the accused reveals their role.',
        'If it is a spy, the regular players win (with several spies, keep going until all are found).',
        'If a regular player was accused, the spy wins.'
      ]
    },
    {
      heading: "The spy's move",
      items: [
        'At any moment the spy may reveal themselves and name the place.',
        'Correct guess — the spy wins. Wrong guess — the regular players win.'
      ]
    },
    {
      heading: 'Time limit',
      items: [
        'We suggest 8–10 minutes per round. When time runs out, everyone points at the player they suspect at the same time; the majority decides.'
      ]
    }
  ]
}
