// // script.js 
window.onload = function () {
  const backgroundMusic = document.getElementById("background-music");
  const game = new Game();
  const keys = {
    arrowleft: "left", a: "left", arrowright: "right", d: "right",
    arrowup: "jump", w: "jump", " ": "jump",
  };
  const held = new Set();

  function handleKey(event) {
    const key = event.key.toLowerCase();
    const action = keys[key];
    if (!action || game.startScreen.style.display !== "none") return;
    event.preventDefault();
    const down = event.type === "keydown";
    if (down) held.add(key);
    else held.delete(key);
    if (action === "jump") {
      if (down && !event.repeat) game.player.pressJump();
      if (!down) game.player.releaseJump();
    } else {
      // stays true while either key for that direction is held
      game.input[action] = [...held].some((k) => keys[k] === action);
    }
  }

  window.addEventListener("keydown", handleKey);
  window.addEventListener("keyup", handleKey);
  window.addEventListener("blur", () => {
    held.clear();
    game.input.left = game.input.right = false;
  });

  document.getElementById("start-button").addEventListener("click", () => {
    game.start();
    backgroundMusic.play();
  });
  ["restart-button", "restart-button2"].forEach((id) =>
    document.getElementById(id).addEventListener("click", () => location.reload()));
};