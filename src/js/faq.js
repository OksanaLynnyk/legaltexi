document.querySelectorAll('.accordion-question').forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;

    question.classList.toggle('active');
    answer.classList.toggle('open');

    if (answer.classList.contains('open')) {
      answer.style.maxHeight = answer.scrollHeight + 'px';

      if (window.innerWidth >= 1442) {
        answer.style.maxHeight =
          answer.scrollHeight + 24 + 'px';
      } else {
        answer.style.maxHeight =
          answer.scrollHeight + 16 + 'px';
      }

    } else {
      answer.style.maxHeight = 0;
    }
  });
});
