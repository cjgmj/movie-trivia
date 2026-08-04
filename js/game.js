const TIME_LIMITS = { easy: 15, medium: 12, hard: 10 };

export class Game {
  constructor({
    questions = [],
    difficulty = "easy",
    timeLimit,
    onTick,
    onTimeUp,
  } = {}) {
    this.questions = [...questions];
    this.difficulty = difficulty;
    this.timeLimit =
      Number(timeLimit) || TIME_LIMITS[difficulty] || TIME_LIMITS.easy;
    this.onTickHandler = onTick;
    this.onTimeUpHandler = onTimeUp;
    this.state = {
      status: "ready",
      currentIndex: 0,
      score: 0,
      timeLeft: this.timeLimit,
      answered: false,
      userAnswers: [],
    };
    this.timer = null;
  }

  start() {
    if (this.state.status === "playing" || !this.questions.length) return false;
    this.clearTimer();
    this.state = {
      status: "playing",
      currentIndex: 0,
      score: 0,
      timeLeft: this.timeLimit,
      answered: false,
      userAnswers: [],
    };
    this.startTimer();
    this.emitTick();
    return true;
  }

  submitAnswer(answer) {
    if (this.state.status !== "playing" || this.state.answered) return false;
    const question = this.getCurrentQuestion();
    this.state.answered = true;
    this.state.userAnswers[this.state.currentIndex] = answer;
    const correct = Boolean(question && answer === question.correctAnswer);
    if (correct) this.state.score += 1;
    this.clearTimer();
    return correct;
  }

  nextQuestion() {
    if (
      !["playing", "time-up"].includes(this.state.status) ||
      !this.state.answered
    )
      return false;
    if (this.state.currentIndex >= this.questions.length - 1) {
      this.state.status = "complete";
      return false;
    }
    this.state.currentIndex += 1;
    this.state.status = "playing";
    this.state.timeLeft = this.timeLimit;
    this.state.answered = false;
    this.startTimer();
    this.emitTick();
    return true;
  }

  getState() {
    return { ...this.state };
  }

  getCurrentQuestion() {
    return this.questions[this.state.currentIndex] || null;
  }

  isGameOver() {
    return this.state.status === "complete" || this.state.status === "time-up";
  }

  onTick(callback) {
    this.onTickHandler = callback;
    return this;
  }

  onTimeUp(callback) {
    this.onTimeUpHandler = callback;
    return this;
  }

  destroy() {
    this.clearTimer();
    this.onTickHandler = null;
    this.onTimeUpHandler = null;
  }

  startTimer() {
    this.clearTimer();
    this.timer = setInterval(() => {
      if (this.state.status !== "playing" || this.state.answered) return;
      this.state.timeLeft -= 1;
      this.emitTick();
      if (this.state.timeLeft <= 0) this.handleTimeUp();
    }, 1000);
  }

  handleTimeUp() {
    if (this.state.status !== "playing" || this.state.answered) return;
    this.state.timeLeft = 0;
    this.state.answered = true;
    this.state.userAnswers[this.state.currentIndex] = undefined;
    this.state.status = "time-up";
    this.clearTimer();
    if (this.onTimeUpHandler)
      this.onTimeUpHandler(this.getState(), this.getCurrentQuestion());
  }

  emitTick() {
    if (this.onTickHandler)
      this.onTickHandler(this.state.timeLeft, this.getState());
  }

  clearTimer() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export function createGame(options) {
  return new Game(options);
}

export { TIME_LIMITS };
