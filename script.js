document.addEventListener('DOMContentLoaded', () => {
  // Staggered entrance animation for the game cards
  const cards = document.querySelectorAll('.game-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 110);
  });

  // Theme toggle with localStorage persistence
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('LemonsWebsiteHub-theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '🌙 Dark Mode';
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    themeToggle.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
    localStorage.setItem('LemonsWebsiteHub-theme', isLight ? 'light' : 'dark');
  });
});