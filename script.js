window.onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  const container = document.querySelector(".hearts-container");

  function createHeart() {
    if (!container) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");

    // position horizontally
    heart.style.left = Math.random() * 100 + "vw";

    // START FROM BOTTOM
    heart.style.bottom = "-20px"; // slightly below screen

    const size = Math.random() * 20 + 10;
    heart.style.setProperty("--size", size + "px");

    const duration = Math.random() * 2 + 3; // 3–5s
    heart.style.animationDuration = duration + "s";

    heart.style.animationDelay = Math.random() * 2 + "s";

    heart.style.opacity = Math.random() * 0.5 + 0.4;

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  function createDot() {
   if (!container) return;

   const dot = document.createElement("div");
   dot.classList.add("dot");

   dot.style.left = Math.random() * 100 + "vw";
   dot.style.bottom = "-20px";

   const size = Math.random() * 3 + 6;
   dot.style.setProperty("--size", size + "px");

   const direction = Math.random() < 0.5 ? -1 : 1;
   dot.style.setProperty("--dir", direction);

   const duration = Math.random() * 6 + 10;
   dot.style.animationDuration = duration + "s";

   dot.style.opacity = Math.random() * 0.4 + 0.2;

   // random color: yellow or blue
   const colors = ["#fffb00", "#23f0ff"];
   dot.style.background = colors[Math.floor(Math.random() * colors.length)];

   container.appendChild(dot);

    setTimeout(() => {
     dot.remove();
   }, duration * 1000);
 }

  const spawnInterval = setInterval(createHeart, 300);
  setInterval(createDot, 300);
};