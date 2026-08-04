function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatTime(seconds) {
  return `00:${String(Math.max(0, seconds)).padStart(2, '0')}`;
}

export function createUI(documentRef = document) {
  const nodes = {
    start: documentRef.querySelector('#start-screen'),
    game: documentRef.querySelector('#game-screen'),
    summary: documentRef.querySelector('#summary-screen'),
    form: documentRef.querySelector('#setup-form'),
    round: documentRef.querySelector('#round-label'),
    timer: documentRef.querySelector('#timer'),
    progress: documentRef.querySelector('#progress-bar'),
    kicker: documentRef.querySelector('#question-kicker'),
    emoji: documentRef.querySelector('#emoji-prompt'),
    copy: documentRef.querySelector('#question-copy'),
    title: documentRef.querySelector('#question-title'),
    answers: documentRef.querySelector('#answer-grid'),
    feedback: documentRef.querySelector('#answer-feedback'),
    score: documentRef.querySelector('#score-value'),
    stars: documentRef.querySelector('#score-stars'),
    summaryTitle: documentRef.querySelector('#summary-title'),
    summaryCopy: documentRef.querySelector('#summary-copy'),
    breakdown: documentRef.querySelector('#summary-breakdown'),
    replay: documentRef.querySelector('#replay-button'),
    settings: documentRef.querySelector('#settings-button')
  };

  function show(name) {
    for (const [key, node] of Object.entries({ start: nodes.start, game: nodes.game, summary: nodes.summary })) {
      node.hidden = key !== name;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderQuestion(question, index, total) {
    nodes.round.textContent = `ROUND ${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    nodes.progress.style.width = `${((index + 1) / total) * 100}%`;
    nodes.kicker.textContent = question.type === 'emoji' ? 'Decode the clue' : question.type === 'true-false' ? 'True or false' : 'Name that movie';
    nodes.emoji.hidden = question.type !== 'emoji';
    nodes.emoji.textContent = question.type === 'emoji' ? question.question.replace(/^Which movie is represented by these emojis\?\s*/, '') : '';
    nodes.emoji.setAttribute('aria-label', question.type === 'emoji' ? `Emoji clue: ${nodes.emoji.textContent}` : '');
    nodes.copy.hidden = question.type === 'emoji';
    nodes.copy.textContent = question.type === 'emoji' ? '' : question.question;
    nodes.title.textContent = question.type === 'emoji' ? 'Which movie is hiding behind these clues?' : 'Choose the correct answer';
    nodes.feedback.textContent = '';
    nodes.feedback.className = 'answer-feedback';
    nodes.answers.replaceChildren();
    question.options.forEach((option) => {
      const button = element('button', '', option);
      button.type = 'button';
      button.dataset.answer = option;
      nodes.answers.append(button);
    });
    nodes.title.focus({ preventScroll: true });
  }

  function renderTimer(seconds) {
    nodes.timer.textContent = formatTime(seconds);
    nodes.timer.classList.toggle('timer-warning', seconds <= 3);
  }

  function showFeedback(correct, timedOut, question) {
    nodes.feedback.className = `answer-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
    nodes.feedback.textContent = timedOut ? `Time's up. Correct answer: ${question.correctAnswer}` : correct ? 'Correct. Keep rolling!' : `Not quite. Correct answer: ${question.correctAnswer}`;
    [...nodes.answers.children].forEach((button) => {
      button.disabled = true;
      button.classList.toggle('is-correct', button.dataset.answer === question.correctAnswer);
      button.classList.toggle('is-wrong', !correct && button.dataset.answer !== question.correctAnswer);
    });
  }

  function renderSummary(state, questions) {
    nodes.score.textContent = `${String(state.score).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
    const rating = questions.length ? Math.round((state.score / questions.length) * 5) : 0;
    nodes.stars.textContent = `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}`;
    nodes.stars.setAttribute('aria-label', `${rating} out of 5 stars`);
    nodes.summaryCopy.textContent = state.score === questions.length ? 'A perfect screening. The lobby is applauding.' : state.score >= questions.length / 2 ? 'You have the instincts of a true cinephile. Ready for an encore?' : 'The credits rolled, but every great cinephile gets a second screening.';
    nodes.breakdown.replaceChildren();
    const heading = element('h3', '', 'Screening breakdown');
    nodes.breakdown.append(heading);
    questions.forEach((question, index) => {
      const item = element('div', 'breakdown-item');
      item.append(element('span', '', `${String(index + 1).padStart(2, '0')} ${question.type.replace('-', ' ')}`));
      item.append(element('strong', '', question.correctAnswer));
      nodes.breakdown.append(item);
    });
  }

  function focusSummary() {
    nodes.summaryTitle.focus({ preventScroll: true });
  }

  return { nodes, show, renderQuestion, renderTimer, showFeedback, renderSummary, focusSummary };
}
