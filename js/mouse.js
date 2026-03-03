export function initMouse({
  startBtn,
  tutorialBtn,
  backToHomeBtn,
  restartGameBtn,
  mainOkayBtn,
  tutorialBackBtn,
  tutorialNextBtn,
  tutorialBackHomeBtn,
}) {
  [
    startBtn,
    tutorialBtn,
    backToHomeBtn,
    restartGameBtn,
    mainOkayBtn,
    tutorialBackBtn,
    tutorialNextBtn,
    tutorialBackHomeBtn,
  ].forEach((btn) => {
    if (!btn) return;

    btn.addEventListener("mousedown", () => {
      btn.style.transform = "scale(0.8)";
    });

    btn.addEventListener("mouseup", () => {
      btn.style.transform = "scale(1)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
    });
  });
}
