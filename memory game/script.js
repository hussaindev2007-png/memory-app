const gameContainer = document.getElementById('game');
const restartBtn = document.getElementById('restart');

const allEmojisSets = [
  ['🐶', '🐱', '🐭', '🦊', '🐻', '🐼', '🐨', '🐯'],
  ['🍎', '🍌', '🍇', '🍉', '🍓', '🍍', '🥝', '🥥'],
  ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑'],
  ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🥏', '🏉']
];

let cardValues = [];
let flippedCards = [];
let lockBoard = false;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  gameContainer.innerHTML = '';

  // Random set select karo
  const randomSet = allEmojisSets[Math.floor(Math.random() * allEmojisSets.length)];
  cardValues = shuffle([...randomSet, ...randomSet]); // duplicate for pairs

  cardValues.forEach(emoji => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="front">${emoji}</div>
      <div class="back">?</div>
    `;
    card.addEventListener('click', () => flipCard(card));
    gameContainer.appendChild(card);
  });

  flippedCards = [];
  lockBoard = false;
}

function flipCard(card) {
  if (lockBoard || card.classList.contains('flipped')) return;
  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    lockBoard = true;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const isMatch = card1.querySelector('.front').textContent === card2.querySelector('.front').textContent;

  if (isMatch) {
    flippedCards = [];
    lockBoard = false;
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

restartBtn.addEventListener('click', createBoard);

// Game start hote hi board create hoga
createBoard();