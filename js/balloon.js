export function initBalloon({ bg }) {
  if (!bg) return;

  const balloons = [
    "images/home-balloon/balloon-blue.png",
    "images/home-balloon/balloon-gray.png",
    "images/home-balloon/balloon-green.png",
    "images/home-balloon/balloon-orange.png",
    "images/home-balloon/balloon-pink.png",
    "images/home-balloon/balloon-red.png",
    "images/home-balloon/balloon-yellow.png",
    "images/home-balloon/balloon-white.png",
    "images/home-balloon/black-bomb.png",
    "images/home-balloon/blue-bomb.png",
    "images/home-balloon/white-bomb.png",
    "images/home-balloon/yellow-bomb.png",
  ];

  function spawnBalloon() {
    const b = document.createElement("img");

    b.src = balloons[Math.floor(Math.random() * balloons.length)];
    b.className = "balloon-pic";
    b.setAttribute("draggable", "true");
    b.addEventListener("contextmenu", (e) => e.preventDefault());

    const side = Math.random() < 0.5 ? "left" : "right";
    b.style.left =
      side === "left"
        ? Math.random() * 40 + "vw"
        : 60 + Math.random() * 40 + "vw";

    b.style.width = 80 + Math.random() * 70 + "px";

    const duration = 6 + Math.random() * 6;
    b.style.animationDuration = duration + "s";

    bg.appendChild(b);

    setTimeout(() => b.remove(), duration * 1000);
  }

  const intervalId = setInterval(spawnBalloon, 500);

  return () => clearInterval(intervalId);
}
