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
        'Звичайні гравці мають вистежити всіх шпигунів.',
        'Шпигуни мають не видати себе й вгадати локацію.'
      ]
    },
    {
      heading: 'Підготовка',
      items: [
        'Додайте від 3 до 8 гравців і виберіть кількість шпигунів (не більше половини гравців).',
        'Передавайте телефон по колу. Кожен гравець натискає на екран, щоб таємно побачити свою роль, і натискає ще раз, щоб приховати її та передати телефон далі.',
        'Усі гравці бачать категорію. Звичайні гравці бачать також локацію, а шпигун — ні.'
      ]
    },
    {
      heading: '1. Коло запитань',
      items: [
        'Гравці по черзі ставлять запитання будь-якому іншому гравцеві, звертаючись на ім\'я. За одне коло кожен ставить одне запитання.',
        'Відповідати можна лише «так», «ні» або одним із варіантів, названих у запитанні. Наприклад: «Тут тепло?» — «Так». «Сюди ходять удень чи вночі?» — «Вночі».',
        'Питайте так, щоб перевірити інших, але не підказати локацію шпигунові.'
      ]
    },
    {
      heading: '2. Коло звинувачень',
      items: [
        'Після повного кола запитань гравці по черзі можуть звинуватити одного гравця й пояснити, чому саме його підозрюють.',
        'Наприкінці кола відбувається голосування: кожен гравець віддає один голос за одного підозрюваного.',
        'Гравець, який набрав найбільше голосів, вибуває й відкриває свою роль. Якщо голоси розділилися порівну, ніхто не вибуває.'
      ]
    },
    {
      heading: '3. Результат голосування',
      items: [
        'Якщо вибув звичайний гравець, гра продовжується без нього, починаючи з нового кола запитань.',
        'Якщо вистежили шпигуна, він має останній шанс назвати локацію. Вгадав — шпигуни перемагають.',
        'Не вгадав — шпигун вибуває. Якщо інших шпигунів немає, перемагають звичайні гравці; якщо є — гра продовжується з нового кола запитань.'
      ]
    },
    {
      heading: 'Хід шпигуна',
      items: [
        'Шпигун може будь-якої миті зізнатися й назвати локацію.',
        'Вгадав — шпигуни перемагають. Не вгадав — шпигун вибуває (далі як у пункті 3).'
      ]
    },
    {
      heading: 'Кінець гри',
      items: [
        'Звичайні гравці перемагають, коли в грі не лишилося жодного шпигуна і ніхто з них не вгадав локацію.',
        'Шпигуни перемагають, якщо шпигун вгадав локацію (сам або після викриття) або якщо шпигунів у грі стало стільки ж, скільки звичайних гравців.'
      ]
    }
  ],
  en: [
    {
      heading: 'Goal',
      items: [
        'Regular players must track down all the spies.',
        'The spies must stay hidden and guess the location.'
      ]
    },
    {
      heading: 'Setup',
      items: [
        'Add 3 to 8 players and choose the number of spies (at most half of the players).',
        'Pass the phone around. Each player taps the screen to secretly see their role, then taps again to hide it and pass the phone on.',
        'Everyone sees the category. Regular players also see the location; the spy does not.'
      ]
    },
    {
      heading: '1. Question round',
      items: [
        'Players take turns asking any other player a question, addressing them by name. Each player asks one question per round.',
        'Answers may only be "yes", "no", or one of the options named in the question. For example: "Is it warm here?" — "Yes." "Do people come here by day or by night?" — "By night."',
        'Ask questions that test the others without giving the location away to the spy.'
      ]
    },
    {
      heading: '2. Accusation round',
      items: [
        'After a full question round, players take turns and may accuse one player, explaining why they suspect them.',
        'At the end of the round everyone votes: each player casts one vote for one suspect.',
        'The player with the most votes is out and reveals their role. If the vote is tied, nobody is out.'
      ]
    },
    {
      heading: '3. Vote result',
      items: [
        'If a regular player is voted out, the game continues without them, starting with a new question round.',
        'If a spy is caught, they get one last chance to name the location. Correct guess — the spies win.',
        'Wrong guess — the spy is out. If no spies remain, the regular players win; otherwise the game continues with a new question round.'
      ]
    },
    {
      heading: "The spy's move",
      items: [
        'At any moment a spy may reveal themselves and name the location.',
        'Correct guess — the spies win. Wrong guess — the spy is out (then as in step 3).'
      ]
    },
    {
      heading: 'End of the game',
      items: [
        'Regular players win when no spies are left in the game and none of them guessed the location.',
        'Spies win if a spy guesses the location (on their own move or after being caught), or if there are as many spies left as regular players.'
      ]
    }
  ]
}
