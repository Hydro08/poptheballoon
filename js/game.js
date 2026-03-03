import { gameState } from "./gameState.js";
export function initGame(elements) {
  const {
    backToHomeBtn,
    restartGameBtn,
    scoreText,
    highScoreText,
    mainOkayBtn,
    mainMessage,
    gameStartTimer,
    timerText,
    blueBalloon,
    grayBalloon,
    greenBalloon,
    orangeBalloon,
    pinkBalloon,
    redBalloon,
    whiteBalloon,
    yellowBalloon,
    bombBlack,
    bombBlue,
    bombWhite,
    bombYellow,
    popSound,
    bombSound,
  } = elements;

  /* === CONFIG === */
  const SAFE_BALLOONS = [
    blueBalloon,
    grayBalloon,
    greenBalloon,
    orangeBalloon,
    pinkBalloon,
    redBalloon,
    whiteBalloon,
    yellowBalloon,
  ];
  const DEADLY_BALLOONS = [bombBlack, bombBlue, bombWhite, bombYellow];
  const ALL_BALLOONS = [...SAFE_BALLOONS, ...DEADLY_BALLOONS];

  const POSITION_INTERVAL = 3000;
  const CHANGE_INTERVAL = 2000;
  const BALLOON_MIN_SIZE = 130;
  const BALLOON_MAX_SIZE = 200;
  const MAX_ATTEMPTS = 50;

  let balloonsToShow = [];
  let positionTimer = null;
  let changeTimer = null;
  let countDownTimer = 3;

  let score = 0;
  let highScore = Number(localStorage.getItem("highScore")) || 0;

  highScoreText.innerText = highScore;
  scoreText.innerText = score;

  /* ===HELPERS === */
  const randomInt = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const hideAllBalloons = () => {
    balloonsToShow.forEach((b) => b.remove());
    balloonsToShow = [];
  };

  const getRandomPosition = (size, parent) => ({
    x: Math.random() * (parent.clientWidth - size),
    y: Math.random() * (parent.clientHeight - size),
  });

  const isOverlapping = (x, y, size) =>
    balloonsToShow.some(
      (b) =>
        !(
          b.offsetLeft + b.offsetWidth < x ||
          b.offsetLeft > x + size ||
          b.offsetTop + b.offsetHeight < y ||
          b.offsetTop > y + size
        ),
    );

  const updateScore = () => {
    scoreText.innerText = score;
    if (score > highScore) {
      highScore = score;
      highScoreText.innerText = highScore;
      localStorage.setItem("highScore", highScore);
    }
  };

  /* === GAME FUNCTIONS === */
  const spawnBalloons = () => {
    hideAllBalloons();
    const balloonCount = randomInt(6, 10);

    for (let i = 0; i < balloonCount; i++) {
      const template = ALL_BALLOONS[randomInt(0, ALL_BALLOONS.length - 1)];
      const clone = template.cloneNode(true);
      template.parentElement.appendChild(clone);

      const size = randomInt(BALLOON_MIN_SIZE, BALLOON_MAX_SIZE);
      Object.assign(clone.style, {
        width: size + "px",
        height: size + "px",
        position: "absolute",
        display: "block",
      });

      let x,
        y,
        valid = false,
        attempts = 0;
      do {
        ({ x, y } = getRandomPosition(size, clone.parentElement));
        valid = !isOverlapping(x, y, size);
        attempts++;
        if (attempts >= MAX_ATTEMPTS) valid = true;
      } while (!valid);

      clone.style.left = x + "px";
      clone.style.top = y + "px";

      balloonsToShow.push(clone);

      clone.addEventListener("click", () => {
        if (DEADLY_BALLOONS.includes(template)) {
          bombSound.play();
          endGame();
          gameState.started = false;
          return;
        }
        const popClone = popSound.cloneNode();
        popClone.play();
        score++;
        updateScore();
        clone.remove();
      });
    }
  };

  const randomizeBalloons = () => {
    balloonsToShow.forEach((b) => {
      if (!b.parentElement) return;
      const parent = b.parentElement;
      const size = b.offsetWidth;
      b.style.left = Math.random() * (parent.clientWidth - size) + "px";
      b.style.top = Math.random() * (parent.clientHeight - size) + "px";
    });
  };

  const startTimers = () => {
    positionTimer = setInterval(randomizeBalloons, POSITION_INTERVAL);
    changeTimer = setInterval(spawnBalloons, CHANGE_INTERVAL);
  };

  const stopTimers = () => {
    clearInterval(positionTimer);
    clearInterval(changeTimer);
  };

  const startGameCountdown = () => {
    /* === hide overlay === */
    gameState.started = true;
    mainMessage.style.display = "none";
    mainMessage.style.pointerEvents = "none";

    backToHomeBtn.style.pointerEvents = "none";

    gameStartTimer.style.display = "flex";
    countDownTimer = 3;
    timerText.innerText = countDownTimer;

    const countdown = setInterval(() => {
      countDownTimer--;
      if (countDownTimer > 0) {
        timerText.innerText = countDownTimer;
      } else {
        clearInterval(countdown);
        timerText.innerText = "GO!!!";
        setTimeout(() => {
          gameStartTimer.style.display = "none";
          spawnBalloons();
          startTimers();
        }, 500);
      }
    }, 1000);
  };

  const endGame = () => {
    stopTimers();
    hideAllBalloons();
    gameStartTimer.style.display = "flex";
    timerText.innerText = "GAME OVER!!!";
    backToHomeBtn.style.pointerEvents = "auto";
    restartGameBtn.style.display = "block";
  };

  const restartGame = () => {
    stopTimers();
    hideAllBalloons();
    score = 0;
    updateScore();
    startGameCountdown();
    restartGameBtn.style.pointerEvents = "none";
    setTimeout(() => {
      restartGameBtn.style.pointerEvents = "auto";
      restartGameBtn.style.display = "none";
    }, 3000);
  };

  /* === UI EVENT LISTENERS === */
  mainOkayBtn.style.pointerEvents = "auto";
  mainOkayBtn.addEventListener("click", startGameCountdown);
  restartGameBtn.addEventListener("click", restartGame);
}
