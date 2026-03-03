import { tutorialState } from "./tutorialState.js";
import { gameState } from "./gameState.js";
export function initAnimation(elements) {
  const {
    headerPage,
    mainPage,
    firstSect,
    secondSect,
    thirdSect,
    h1Header,
    pop,
    the,
    balloon,
    homeTagline,
    startBtn,
    tutorialBtn,
    backToHomeBtn,
    mainOkayBtn,
    tutorialBackHomeBtn,
    tutorialNextBtn,
  } = elements;

  const taglineChanger = [
    "Don't Miss a Balloon!",
    "Fast hands, sharp eyes!",
    "How many balloons can you pop?",
    "Eyes up, fingers ready!",
    "Blink and you lose!",
    "Satisfying pops only",
    "Pop pop hooray!",
    "Beat your high score!",
    "No misses allowed!",
    "Every second counts!",
    "Balloons won’t wait!",
  ];

  let active = startBtn;

  setInterval(() => {
    const randomTagline = Math.floor(Math.random() * taglineChanger.length);
    homeTagline.textContent = taglineChanger[randomTagline];
  }, 3000);

  function set(btn1, btn2) {
    startBtn.className = "start-button " + btn1;
    tutorialBtn.className = "tutorial-button " + btn2;
  }

  function setActiveBtn() {
    if (active === startBtn) {
      set("big-button", "small-button");
    } else if (active === tutorialBtn) {
      set("small-button", "big-button");
    } else {
      set("big-button", "small-button");
    }
  }

  tutorialNextBtn.addEventListener("click", () => {
    if (tutorialState.currentStep >= tutorialState.tutsMessage.length - 1) {
      homeFunc();
    }
  });

  startBtn.addEventListener("click", () => {
    if (active) {
      startAnimation(pop, the, balloon);
      startBtn.disabled = true;
      backToHomeBtn.disabled = false;
      tutorialBtn.disabled = true;
      backToHomeBtn.style.display = "block";
      mainOkayBtn.style.display = "block";
      setTimeout(() => {
        secondPage();
        history.pushState({ section: "secondSect" }, "", "#game-area");
      }, 1200);
    }
  });

  startBtn.addEventListener("mouseover", () => {
    if (active != startBtn) {
      active = startBtn;
      setActiveBtn();
      active = startBtn;
      return;
    }
  });

  backToHomeBtn.addEventListener("click", () => {
    gameState.started = false;
    homeFunc();
  });

  function homeFunc() {
    homeAnimation(pop, the, balloon);
    startBtn.disabled = false;
    backToHomeBtn.disabled = true;
    tutorialBtn.disabled = false;
    setTimeout(() => {
      firstPage();
      history.pushState({ section: "firstSect" }, "", "#home-area");
    }, 1100);
  }

  tutorialBtn.addEventListener("click", () => {
    if (active) {
      tutorialAnimation(pop, the, balloon);
      startBtn.disabled = true;
      backToHomeBtn.disabled = false;
      tutorialBtn.disabled = true;
      tutorialBackHomeBtn.style.display = "block";
      tutorialNextBtn.style.display = "block";
      setTimeout(() => {
        thirdPage();
        history.pushState({ section: "thirdSect" }, "", "#tutorial-area");
      }, 1400);
    }
  });

  tutorialBtn.addEventListener("mouseover", () => {
    if (active != tutorialBtn) {
      active = tutorialBtn;
      setActiveBtn();
      return;
    }
  });

  tutorialBackHomeBtn.addEventListener("click", () => {
    homeAnimation(pop, the, balloon);
    startBtn.disabled = false;
    backToHomeBtn.disabled = true;
    tutorialBtn.disabled = false;
    setTimeout(() => {
      firstPage();
      history.pushState({ section: "firstSect" }, "", "#home-area");
    }, 1100);
  });

  window.addEventListener("popstate", (event) => {
    startBtn.disabled = false;
    backToHomeBtn.disabled = false;
    tutorialBtn.disabled = false;
    switch (event.state?.section) {
      case "secondSect":
        startAnimation(pop, the, balloon);
        setTimeout(() => secondPage(), 1200);
        break;
      case "thirdSect":
        tutorialAnimation(pop, the, balloon);
        setTimeout(() => thirdPage(), 1400);
        break;
      default:
        if (gameState.started) startBtn.innerHTML = `RESUME <br> ⏸`;
        homeAnimation(pop, the, balloon);
        setTimeout(() => firstPage(), 1100);
    }
  });

  history.replaceState({ section: "firstSect" }, "", "#home-area");

  function firstPage() {
    headerPage.style.height = "30vh";
    h1Header.forEach((h1) => (h1.style.fontSize = "90px"));
    mainPage.style.height = "70vh";

    show(firstSect);
    hide(secondSect);
    hide(thirdSect);
  }

  function secondPage() {
    headerPage.style.height = "20vh";
    h1Header.forEach((h1) => (h1.style.fontSize = "70px"));
    mainPage.style.height = "80vh";

    hide(firstSect);
    show(secondSect);
    hide(thirdSect);
  }

  function thirdPage() {
    headerPage.style.height = "20vh";
    h1Header.forEach((h1) => (h1.style.fontSize = "70px"));
    mainPage.style.height = "80vh";

    hide(firstSect);
    hide(secondSect);
    show(thirdSect);
  }
}

function show(ele) {
  ele.style.width = "100%";
  ele.style.opacity = "1";
}

function hide(ele) {
  ele.style.width = "0";
  ele.style.opacity = "0";
}

function startAnimation(pop, the, balloon) {
  pop.style.transform = "translateY(-30px)";
  setTimeout(() => (the.style.transform = "translateY(-30px)"), 200);
  setTimeout(() => (balloon.style.transform = "translateY(-30px)"), 400);

  setTimeout(() => (pop.style.transform = "translateY(0)"), 600);
  setTimeout(() => (the.style.transform = "translateY(0)"), 800);
  setTimeout(() => (balloon.style.transform = "translateY(0)"), 1000);
}

function homeAnimation(pop, the, balloon) {
  pop.style.transform = "translateX(-60px)";
  setTimeout(() => (balloon.style.transform = "translateX(60px)"), 200);
  setTimeout(() => (the.style.transform = "scale(0.5)"), 400);

  setTimeout(() => (pop.style.transform = "translateX(0)"), 600);
  setTimeout(() => (balloon.style.transform = "translateX(0)"), 800);
  setTimeout(() => (the.style.transform = "scale(1)"), 1000);
}

function tutorialAnimation(pop, the, balloon) {
  pop.style.transform = "scale(0)";
  setTimeout(() => (the.style.transform = "scale(0)"), 400);
  setTimeout(() => (balloon.style.transform = "scale(0)"), 600);

  setTimeout(() => (balloon.style.transform = "scale(1)"), 800);
  setTimeout(() => (the.style.transform = "scale(1)"), 1000);
  setTimeout(() => (pop.style.transform = "scale(1)"), 1200);
}
