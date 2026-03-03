import { tutorialState } from "./tutorialState.js";

export function initTutorial(elements) {
  const {
    tutorialMessage,
    tutorialMessageP,
    tutorialNextBtn,
    tutorialBalloon,
    tutorialBackBtn,
    tutorialDeadlyBalloon,
    tutorialScore,
    popSound,
    bombSound,
  } = elements;

  let balloonPopped = false;
  let repositionTimeout = null;

  tutorialState.currentStep = 0;
  tutorialState.tutorialScoreNum = 0;

  tutorialState.tutsMessage = [
    {
      text: "Welcome to the game! Click the balloons when they appear.",
      ...tutorialState.centerPos,
    },
    {
      text: "As you can see, your current score is 0.",
      ...tutorialState.scorePos,
    },
    {
      text: "You can pop the balloon if appeared.",
      ...tutorialState.centerPos,
    },
    {
      text: "The score increases by 1 every time you pop a balloon.",
      ...tutorialState.scorePos,
    },
    {
      text: "Don't click the black balloon, or you will die. But for this example, go ahead and click it.",
      ...tutorialState.centerPos,
    },
    {
      text: "All done! You can now play the game!",
      ...tutorialState.centerPos,
    },
  ];

  showSteps();

  function showSteps() {
    const step = tutorialState.tutsMessage[tutorialState.currentStep];
    tutorialMessageP.innerText = step.text;
    tutorialMessage.style.top = step.top;
    tutorialMessage.style.left = step.left;

    tutorialNextBtn.innerText =
      tutorialState.currentStep === tutorialState.tutsMessage.length - 1
        ? "Okay"
        : "Next";
  }

  function finishTutorial() {
    tutorialMessage.style.opacity = "0";

    setTimeout(() => {
      tutorialState.currentStep = "0";
      showSteps();
      tutorialMessage.style.opacity = "1";
      tutorialMessage.style.display = "flex";
    }, 1500);
  }

  function randomizePosition() {
    const parent = tutorialBalloon.parentElement;

    const maxLeft =
      Math.random() * (parent.clientWidth - tutorialBalloon.offsetWidth);
    const maxTop =
      Math.random() * (parent.clientHeight - tutorialBalloon.offsetHeight);

    tutorialBalloon.style.left = maxLeft + "px";
    tutorialBalloon.style.top = maxTop + "px";
    tutorialDeadlyBalloon.style.left = maxLeft + "px";
    tutorialDeadlyBalloon.style.top = maxTop + "px";
  }

  function balloonNotPop() {
    clearTimeout(repositionTimeout);

    repositionTimeout = setTimeout(() => {
      if (!balloonPopped) {
        randomizePosition();
        balloonNotPop();
      }
    }, 2000);
  }

  tutorialBackBtn.addEventListener("click", () => {
    balloonPopped = false;

    if (tutorialState.currentStep <= 0) return;

    tutorialState.currentStep--;
    showSteps();

    if (tutorialState.currentStep < 1) {
      tutorialBackBtn.style.display = "none";
    }
  });

  tutorialNextBtn.addEventListener("click", () => {
    balloonPopped = false;

    if (tutorialState.currentStep === tutorialState.tutsMessage.length - 1) {
      finishTutorial();
      return;
    }

    tutorialState.currentStep++;
    showSteps();

    if (tutorialState.currentStep >= 1) {
      tutorialBackBtn.style.display = "block";
    }

    if (tutorialState.currentStep === tutorialState.firstStop) {
      tutorialMessage.style.display = "none";
      balloonNotPop();
      tutorialBalloon.style.display = "block";
      tutorialBalloon.style.pointerEvents = "all";
      tutorialBalloon.style.opacity = "1";
    }

    if (tutorialState.currentStep === tutorialState.secondStop) {
      tutorialMessage.style.display = "none";
      balloonNotPop();
      tutorialDeadlyBalloon.style.display = "block";
      tutorialDeadlyBalloon.style.pointerEvents = "all";
      tutorialDeadlyBalloon.style.opacity = "1";
    }
  });

  tutorialBalloon.addEventListener("click", () => {
    if (balloonPopped) return;

    balloonPopped = true;
    popSound.play();

    tutorialBalloon.style.pointerEvents = "none";
    tutorialBalloon.style.opacity = "0";
    clearTimeout(repositionTimeout);

    setTimeout(() => (tutorialBalloon.style.display = "none"), 500);

    setTimeout(() => {
      tutorialMessage.style.display = "flex";
      tutorialMessage.style.opacity = "1";
      tutorialState.tutorialScoreNum += 1;
      tutorialScore.innerText = tutorialState.tutorialScoreNum;
    }, 500);
  });

  tutorialDeadlyBalloon.addEventListener("click", () => {
    if (balloonPopped) return;

    balloonPopped = true;
    bombSound.play();

    tutorialDeadlyBalloon.style.pointerEvents = "none";
    tutorialDeadlyBalloon.style.opacity = "0";
    clearTimeout(repositionTimeout);
    setTimeout(() => (tutorialDeadlyBalloon.style.display = "none"), 500);

    setTimeout(() => {
      tutorialMessage.style.display = "flex";
      tutorialMessage.style.opacity = "1";
    }, 500);
  });

  window.addEventListener("popstate", () => {
    clearTimeout(repositionTimeout);
  });
}
