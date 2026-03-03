import { initAnimation } from "./animation.js";
import { initBalloon } from "./balloon.js";
import { initMouse } from "./mouse.js";
import { initTutorial } from "./tutorial.js";
import { initGame } from "./game.js";

const elements = {
  /* === PAGES === */
  headerPage: document.getElementById("headerPage"),
  mainPage: document.getElementById("mainPage"),
  firstSect: document.getElementById("firstSect"),
  secondSect: document.getElementById("secondSect"),
  thirdSect: document.getElementById("thirdSect"),

  /* === HOME === */
  homeTagline: document.getElementById("homeTagline"),
  startBtn: document.getElementById("startBtn"),
  tutorialBtn: document.getElementById("tutorialBtn"),
  h1Header: document.querySelectorAll("header h1"),
  pop: document.getElementById("pop"),
  the: document.getElementById("the"),
  balloon: document.getElementById("balloon"),
  bg: document.getElementById("balloon-bg"),

  /* === GAME === */
  backToHomeBtn: document.getElementById("backToHomeBtn"),
  restartGameBtn: document.getElementById("restartGameBtn"),
  scoreText: document.getElementById("scoreText"),
  highScoreText: document.getElementById("highScoreText"),
  mainMessage: document.getElementById("mainMessage"),
  mainOkayBtn: document.getElementById("mainOkayBtn"),
  gameStartTimer: document.getElementById("gameStartTimer"),
  timerText: document.getElementById("timerText"),

  /* === BALLOONS === */
  blueBalloon: document.getElementById("blueBalloon"),
  grayBalloon: document.getElementById("grayBalloon"),
  orangeBalloon: document.getElementById("orangeBalloon"),
  pinkBalloon: document.getElementById("pinkBalloon"),
  greenBalloon: document.getElementById("greenBalloon"),
  redBalloon: document.getElementById("redBalloon"),
  yellowBalloon: document.getElementById("yellowBalloon"),
  whiteBalloon: document.getElementById("whiteBalloon"),
  bombBlack: document.getElementById("bombBlack"),
  bombBlue: document.getElementById("bombBlue"),
  bombWhite: document.getElementById("bombWhite"),
  bombYellow: document.getElementById("bombYellow"),

  /* === TUTORIAL === */
  tutorialMessage: document.getElementById("tutorialMessage"),
  tutorialMessageP: document.getElementById("tutorialMessageP"),
  tutorialBackBtn: document.getElementById("tutorialBackBtn"),
  tutorialNextBtn: document.getElementById("tutorialNextBtn"),
  tutorialBalloon: document.getElementById("tutorialBalloon"),
  tutorialDeadlyBalloon: document.getElementById("tutorialDeadlyBalloon"),
  tutorialBackHomeBtn: document.getElementById("tutorialBackHomeBtn"),
  tutorialScore: document.getElementById("tutorialScore"),
  popSound: document.getElementById("popSound"),
  bombSound: document.getElementById("bombSound"),
};

initAnimation(elements);
initGame(elements);
initMouse(elements);
initBalloon(elements);
initTutorial(elements);
