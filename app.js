// 1. Find the elements
const quoteText = document.querySelector('#quote-text');
const quoteAuthor = document.querySelector('#quote-author');
const quoteCategory = document.querySelector('#quote-category');
const quoteCard = document.querySelector('.quote-card');
const newQuoteBtn = document.querySelector('#new-quote-btn');
const favBtn = document.querySelector('#fav-btn');
const themeBtn = document.querySelector('#theme-btn');

let quotes = [];

// 2. Read the notebook
async function loadQuotes() {
  try {
    const response = await fetch('quotes.json');
    if (!response.ok) {
      throw new Error(`HTTP-fel: ${response.status}`);
    }
    quotes = await response.json();
    showRandomQuote();
  } catch (error) {
    quoteText.textContent = 'Kunde inte ladda citaten.';
    console.error(error);
  }
}

// 3. Show a random quote
function showRandomQuote() {
  if (quotes.length === 0) return;

  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];

  quoteText.textContent = `"${selectedQuote.quote}"`;
  quoteAuthor.textContent = `- ${selectedQuote.author}`;
  quoteCategory.textContent = selectedQuote.category;

  // A new quote starts without a favorite mark
  quoteCard.classList.remove('is-favorite');
  favBtn.textContent = '☆ Markera som favorit';
}

// 4. Switch favorite on and off
function toggleFavorite() {
  const isFavorite = quoteCard.classList.toggle('is-favorite');
  favBtn.textContent = isFavorite ? '★ Favoritmarkerad' : '☆ Markera som favorit';
}

// 5. Switch dark mode on and off
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
}

// 6. Listen for clicks, then start
newQuoteBtn.addEventListener('click', showRandomQuote);
favBtn.addEventListener('click', toggleFavorite);
themeBtn.addEventListener('click', toggleTheme);

loadQuotes();