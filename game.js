// // game.js
// class Game {
//   constructor() {
//     this.startScreen = document.querySelector("#game-intro");
//     this.gameScreen = document.querySelector("#game-screen");
//     this.gameEndScreen = document.querySelector("#game-end");
//     this.gameEndScreen2 = document.querySelector("#game-end2");

//     this.platforms = []; 
//     this.platformPositions = {
//       level0: [
//         { left: 500, top: 100 },
//         { left: 400, top: 250 },
//         { left: 100, top: 400 },
//         { left: 300, top: 550 },
//         { left: 650, top: 600 },
//         { left: 700, top: 250 },
//       ],
//       level1: [
//         { left: 200, top: 150 },
//         { left: 400, top: 250 },
//         { left: 500, top: 400 },
//         { left: 100, top: 500 },
//         { left: 300, top: 550 },
//         { left: 550, top: 600 },
//         { left: 650, top: 200 },
//         { left: 800, top: 100 },
//       ],
//       level2: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level3: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level4: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level5: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level6: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level7: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level8: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level9: [
//         { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//       level10: [
//          { left: 200, top: 550 },
//         { left: 400, top: 350 },
//         { left: 100, top: 400 },
//         { left: 400, top: 650 },
//         { left: 200, top: 100 },
//         { left: 600, top: 150 },
//         { left: 550, top: 500 },
//         { left: 650, top: 300 },
//         { left: 800, top: 400 },
//         { left: 250, top: 200 },
//       ],
//     };
//     this.currentPlatform = this.platformPositions.level0; // initial platform positions
//     this.player = new Player(
//       this.gameScreen,
//       460,
//       650,
//       60,
//       90,
//       "./images/player-right.png"
//     );
//     this.height = 700;
//     this.width = 1000;
//     this.lastTimestamp = 0;
//     this.fixedTimeStep = 1 / 60;

//     this.levels = [
//       "./images/level0.png",
//       "./images/level1.png",
//       "./images/level2.png",
//       "./images/level3.png",
//       "./images/level4.png",
//       "./images/level5.png",
//       "./images/level6.png",
//       "./images/level7.png",
//       "./images/level8.png",
//       "./images/level9.png",
//       "./images/level10.png",
//     ];
//     this.currentLevel = 0;
//     this.levelCounter = document.getElementById("level"); // to update level count
//     this.collectibleItem = null;
//     this.hasCollectedItem = false;
//     this.gameIsOver = false;
//     this.createPlatforms(this.gameScreen, this.currentPlatform);
//   }

//   createPlatforms(gameScreen, platformPositions) {
//     platformPositions.forEach((position) => {
//       this.platforms.push(new Platform(gameScreen, position.left, position.top, 100, 20));
//     });
//     return this.platforms;
//   }

//   removePlatforms() {
//     document.querySelectorAll(".platform").forEach((e) => {
//       e.remove()
//     })
//   }

//   start() {
//     this.gameScreen.style.height = `${this.height}px`;
//     this.gameScreen.style.width = `${this.width}px`;

//     this.startScreen.style.display = "none";
//     this.gameScreen.style.display = "block";

//     this.gameLoop();
//   }

//   gameLoop(timestamp) {
//     if (this.gameIsOver) {
//       return;
//     }
//     if (!this.lastTimestamp) {
//       this.lastTimestamp = timestamp;
//     }

//     const deltaTime = (timestamp - this.lastTimestamp) / 1000; // Convert to seconds
//     this.lastTimestamp = timestamp;

//     this.update(deltaTime); 

//     window.requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
//   }

//   update(deltaTime) {
//     this.player.move(deltaTime);
//     if (!this.hasCollectedItem && this.currentLevel === 10) {
//       if (this.player.isCollidingWith(this.collectibleItem)) {
//         this.hasCollectedItem = true;
//         this.showWinScreen();
//       }
//     }

//     for (const platform of this.platforms) {  
//       this.player.isCollidingWith(platform);  
//       if (this.player.isCollidingWith(platform)) {
//         this.player.handlePlatformCollision(platform);  
//       }
//     }

//     if (this.player.top + this.player.height <= 0) { 

//       if (this.currentLevel < this.levels.length - 1) { 
//         this.currentLevel++;
//         this.removePlatforms(); 
//         this.platforms = [];  
//         this.createPlatforms(this.gameScreen, this.platformPositions["level" + this.currentLevel]); 

//         this.gameScreen.style.backgroundImage = `url('${this.levels[this.currentLevel] 
//           }')`;
//         this.player.top = 650; 

//         this.updateLevelCounter(); 
//       }

//       if (this.currentLevel === 10 && !this.collectibleItem) { 
//         this.collectibleItem = new Collectible(
//           this.gameScreen,
//           550,
//           30,
//           50,
//           140,
//           "images/Sword.png"
//         );
//       }
//     }
//   }

//   updateLevelCounter() {
//     this.levelCounter.textContent = this.currentLevel;
//   }

//   showWinScreen() {
//     this.player.element.remove();
//     this.gameIsOver = true;
//     this.gameScreen.style.display = "none";
//     const gameEndScreen2 = document.querySelector("#game-end2");
//     gameEndScreen2.style.display = "block";
//   }

//   endGame() {
//     this.player.element.remove();
//     this.gameIsOver = true;
//     if (!this.hasCollectedItem) {
//       this.gameScreen.style.display = "none";
//       this.gameEndScreen.style.display = "block";
//     }
//   }
// }

const TOTAL_LEVELS = 25;
const STEP = 1 / 120;

// Seeded random: each level is different, but the same on every run
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Game {
  constructor() {
    this.startScreen = document.querySelector("#game-intro");
    this.gameScreen = document.querySelector("#game-screen");
    this.gameEndScreen = document.querySelector("#game-end");
    this.gameEndScreen2 = document.querySelector("#game-end2");
    this.levelCounter = document.getElementById("level");
    this.hud = document.createElement("span");
    this.levelCounter.parentElement.appendChild(this.hud);
    this.width = 1000;
    this.height = 700;
    this.input = { left: false, right: false };
    this.player = new Player(this.gameScreen, 460, 610, 60, 90, "./images/player-right.png");
    this.platforms = [];
    this.bats = [];
    this.candies = [];
    this.collectibleItem = null;
    this.currentLevel = 0;
    this.lives = 5;
    this.score = 0;
    this.safeTimer = 0;
    this.gameIsOver = false;
  }

  start() {
    // padding/max-width from the CSS would distort the 1000x700 coordinates
    const zoom = Math.min(1, (window.innerWidth * 0.9) / this.width, (window.innerHeight * 0.95) / this.height);
    Object.assign(this.gameScreen.style, {
      width: `${this.width}px`, height: `${this.height}px`, padding: 0,
      maxWidth: "none", flexShrink: 0, zoom, display: "block",
    });
    this.startScreen.style.display = "none";
    this.gameScreen.scrollIntoView({ block: "center" });
    this.loadLevel(0);
    this.lastTimestamp = performance.now();
    this.accumulator = 0;
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  gameLoop(timestamp) {
    if (this.gameIsOver) return;
    // fixed time step: identical physics on 60Hz and 144Hz screens
    this.accumulator += Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;
    while (this.accumulator >= STEP && !this.gameIsOver) {
      this.update(STEP);
      this.accumulator -= STEP;
    }
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  loadLevel(n) {
    [...this.platforms, ...this.bats, ...this.candies].forEach((o) => o.element.remove());
    this.platforms = [];
    this.bats = [];
    this.candies = [];
    this.currentLevel = n;

    const random = seeded(n * 7919 + 13);
    const difficulty = n / (TOTAL_LEVELS - 1);
    const addPlatform = (center, top, width, type) => {
      const p = new Platform(this.gameScreen, center - width / 2, top, width, 20, type);
      this.platforms.push(p);
      return p;
    };

    let center = 200 + random() * 600;
    let previous = addPlatform(center, 660, 220);

    // every platform is placed within jumping reach of the one below
    while (previous.top > 150) {
      const top = Math.max(130, previous.top - (105 + random() * 35));
      const width = 170 - 70 * difficulty;
      const offset = (previous.width + width) / 2 + 20 + random() * (40 + 60 * difficulty);
      let direction = random() < 0.5 ? -1 : 1;
      const next = center + direction * offset;
      if (next - width / 2 < 20 || next + width / 2 > 980) direction *= -1;
      center += direction * offset;

      let type = "solid";
      if (top > 130) {
        const odd = this.platforms.length % 2 === 1;
        if (n >= 3 && odd && random() < 0.3 + 0.4 * difficulty) type = "moving";
        else if (n >= 10 && random() < difficulty * 0.6) type = "crumble";
      }
      previous = addPlatform(center, top, width, type);
      previous.range = Math.max(0, Math.min(60, previous.left - 10, 990 - previous.left - width));
      if (random() < 0.5) this.candies.push(this.makeSprite("🍬", center - 15, top - 40));
    }

    const batCount = n < 5 ? 0 : n < 15 ? 1 : 2;
    for (let i = 0; i < batCount; i++) {
      const bat = this.makeSprite("🦇", random() * 900, this.platforms[2 + i].top - 60);
      bat.speed = (random() < 0.5 ? -1 : 1) * (90 + 110 * difficulty);
      this.bats.push(bat);
    }

    if (n === TOTAL_LEVELS - 1) {
      this.collectibleItem = new Collectible(this.gameScreen, center - 25,
        Math.max(0, previous.top - 140), 50, 140, "images/Sword.png");
    }

    const image = Math.round(difficulty * 10);
    this.gameScreen.style.backgroundImage = `url('./images/level${image}.png')`;
    this.respawn();
    this.updateLevelCounter();
  }

  makeSprite(emoji, left, top) {
    const element = document.createElement("div");
    element.textContent = emoji;
    Object.assign(element.style, {
      position: "absolute", left: `${left}px`, top: `${top}px`, fontSize: "30px", lineHeight: "30px",
    });
    this.gameScreen.appendChild(element);
    return { element, left, top, width: 30, height: 30 };
  }

  respawn() {
    const start = this.platforms[0];
    this.player.spawn(start.left + start.width / 2 - 30, start.top - this.player.height);
    this.safeTimer = 1.5;
  }

  loseLife() {
    this.lives--;
    this.updateLevelCounter();
    if (this.lives <= 0) this.endGame();
    else this.respawn();
  }

  update(dt) {
    this.platforms.forEach((p) => p.update(dt));
    const direction = this.input.right - this.input.left;
    const floor = this.currentLevel === 0 ? this.height : null;
    this.player.update(dt, direction, this.platforms, floor, this.width);
    this.safeTimer -= dt;
    this.player.element.style.opacity = this.safeTimer > 0 ? 0.6 : 1;

    for (const bat of this.bats) {
      bat.left += bat.speed * dt;
      if (bat.left < 0 || bat.left > this.width - bat.width) {
        bat.speed *= -1;
        bat.left = Math.max(0, Math.min(this.width - bat.width, bat.left));
      }
      bat.element.style.left = `${bat.left}px`;
      if (this.safeTimer <= 0 && this.player.isCollidingWith(bat)) return this.loseLife();
    }

    this.candies = this.candies.filter((candy) => {
      if (!this.player.isCollidingWith(candy)) return true;
      candy.element.remove();
      this.score++;
      if (this.score % 10 === 0) this.lives++;
      this.updateLevelCounter();
      return false;
    });

    if (this.collectibleItem && this.player.isCollidingWith(this.collectibleItem)) {
      return this.showWinScreen();
    }
    if (this.player.top > this.height) return this.loseLife();
    if (this.player.top + this.player.height <= 0 && this.currentLevel < TOTAL_LEVELS - 1) {
      this.loadLevel(this.currentLevel + 1);
    }
  }

  updateLevelCounter() {
    this.levelCounter.textContent = this.currentLevel;
    this.hud.textContent = ` / ${TOTAL_LEVELS - 1}   ❤️ ${this.lives}   🍬 ${this.score}`;
  }

  showWinScreen() {
    this.gameIsOver = true;
    this.gameScreen.style.display = "none";
    this.gameEndScreen2.style.display = "block";
  }

  endGame() {
    this.gameIsOver = true;
    this.gameScreen.style.display = "none";
    this.gameEndScreen.style.display = "block";
  }
}