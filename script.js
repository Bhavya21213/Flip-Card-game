const symbols = ['🧠', '🧠', '🔢', '🔢', '🔍', '🔍', '💡', '💡', '🧮', '🧮', '📊', '📊', '📚', '📚', '🎯', '🎯'];
let cards = [...symbols];
let flippedCards = [];
let matchedCards = [];
let moveCount = 0;

const board = document.getElementById('gameBoard');
const moveDisplay = document.getElementById('moveCount');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createBoard() {
  board.innerHTML = '';
  shuffle(cards);
  cards.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${symbol}</div>
      </div>
    `;
    card.addEventListener('click', () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (card.classList.contains('flipped') || flippedCards.length === 2) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moveCount++;
    moveDisplay.textContent = moveCount;
    checkForMatch();
  }
}

function checkForMatch() {
  const [card1, card2] = flippedCards;
  const symbol1 = card1.querySelector('.card-back').textContent;
  const symbol2 = card2.querySelector('.card-back').textContent;

  if (symbol1 === symbol2) {
    matchedCards.push(card1, card2);
    flippedCards = [];

    if (matchedCards.length === cards.length) {
      setTimeout(() => {
        alert(`🎉 You Won in ${moveCount} moves!`);
      }, 500);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
    }, 800);
  }
}

function restartGame() {
  flippedCards = [];
  matchedCards = [];
  moveCount = 0;
  moveDisplay.textContent = 0;
  createBoard();
}

window.onload = createBoard;
