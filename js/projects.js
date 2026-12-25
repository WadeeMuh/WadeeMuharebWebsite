const filterButtons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(b => b.classList.toggle('active', b === button));
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Card flip
cards.forEach(card => {
  const front = card.querySelector('.card-front');
  const back = card.querySelector('.card-back');

  card.querySelectorAll('.flip-btn').forEach(button => {
    button.addEventListener('click', () => {
      const flipped = card.classList.toggle('flipped');
      front.inert = flipped;
      back.inert = !flipped;

      const side = flipped ? back : front;
      side.querySelector('.flip-btn').focus({ preventScroll: true });
    });
  });
});